import pandas as pd, numpy as np, shap, json
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, r2_score
d = pd.read_csv("../datos/concreto_resistencia.csv")
print(d.describe().round(1).T)
print("duplicados", d.duplicated().sum())
X = d.drop(columns="resistencia"); y = d["resistencia"]
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.2, random_state=0)
lin = LinearRegression().fit(Xtr, ytr)
rf = RandomForestRegressor(n_estimators=300, random_state=0, n_jobs=-1).fit(Xtr, ytr)
for n,m in [("lin",lin),("rf",rf)]:
    p = m.predict(Xte); print(n, "MAE", round(mean_absolute_error(yte,p),2), "R2", round(r2_score(yte,p),3))
ex = shap.TreeExplainer(rf)
sv = ex(Xte)
print("base", sv.base_values[0], "media pred train", rf.predict(Xtr).mean(), "media y train", ytr.mean())
imp = pd.Series(np.abs(sv.values).mean(0), index=X.columns).sort_values(ascending=False)
print(imp.round(2))
# edad dependence
s = pd.DataFrame({"edad": Xte.edad.values, "shap_edad": sv.values[:, list(X.columns).index("edad")]})
print(s.groupby("edad").shap_edad.agg(["mean","count"]).round(1))
# ceniza x edad on full data shap
svall = ex(X)
c = list(X.columns).index("ceniza")
df = pd.DataFrame({"ceniza": X.ceniza, "edad": X.edad, "sh": svall.values[:, c]})
df["con_ceniza"] = df.ceniza > 0
df["joven"] = np.where(df.edad <= 14, "<=14 d", np.where(df.edad<=56, "15-56", ">56"))
print(df.groupby(["joven","con_ceniza"]).sh.agg(["mean","count"]).round(2))
# raw data check: strength by ash presence and age
d["con_ceniza"] = d.ceniza > 0
d["grupo_edad"] = pd.cut(d.edad, [0,7,28,56,400])
print(d.groupby(["grupo_edad","con_ceniza"]).resistencia.agg(["mean","count"]).round(1))
# water
a = list(X.columns).index("agua")
print("corr agua-shap", np.corrcoef(X.agua, svall.values[:, a])[0,1].round(2))
