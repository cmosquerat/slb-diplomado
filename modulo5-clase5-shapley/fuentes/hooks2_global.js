/* Aditivo y agua (kg por m³) de las 1.030 mezclas, tal como vienen en datos/concreto_resistencia.csv */
const ADAG = [[2.5,162.0],[2.5,162.0],[0.0,228.0],[0.0,228.0],[0.0,192.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,192.0],[0.0,192.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,192.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,192.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,192.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,192.0],[0.0,192.0],[0.0,228.0],[0.0,192.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,192.0],[0.0,228.0],[0.0,228.0],[0.0,228.0],[0.0,192.0],[0.0,228.0],[0.0,228.0],[0.0,146.0],[10.1,170.1],[8.6,175.5],[16.5,153.5],[18.6,151.4],[23.4,126.6],[8.9,181.1],[32.2,137.8],[16.5,153.5],[12.1,157.9],[28.2,141.8],[16.5,153.5],[14.3,155.7],[11.4,147.4],[11.6,164.9],[10.3,183.8],[15.9,153.9],[11.6,164.9],[11.2,144.7],[11.6,164.9],[11.1,186.0],[22.0,145.9],[11.6,164.9],[9.5,174.9],[10.1,170.1],[8.6,175.5],[16.5,153.5],[18.6,151.4],[23.4,126.6],[8.9,181.1],[32.2,137.8],[16.5,153.5],[12.1,157.9],[28.2,141.8],[16.5,153.5],[14.3,155.7],[11.4,147.4],[11.6,164.9],[10.3,183.8],[15.9,153.9],[11.6,164.9],[11.2,144.7],[11.6,164.9],[11.1,186.0],[22.0,145.9],[11.6,164.9],[9.5,174.9],[10.1,170.1],[8.6,175.5],[16.5,153.5],[18.6,151.4],[23.4,126.6],[8.9,181.1],[32.2,137.8],[16.5,153.5],[12.1,157.9],[28.2,141.8],[16.5,153.5],[14.3,155.7],[11.4,147.4],[11.6,164.9],[10.3,183.8],[15.9,153.9],[11.6,164.9],[11.2,144.7],[11.6,164.9],[11.1,186.0],[22.0,145.9],[11.6,164.9],[9.5,174.9],[10.1,170.1],[8.6,175.5],[16.5,153.5],[18.6,151.4],[23.4,126.6],[8.9,181.1],[32.2,137.8],[16.5,153.5],[12.1,157.9],[28.2,141.8],[16.5,153.5],[14.3,155.7],[11.4,147.4],[11.6,164.9],[10.3,183.8],[15.9,153.9],[11.6,164.9],[11.2,144.7],[11.6,164.9],[11.1,186.0],[22.0,145.9],[11.6,164.9],[9.5,174.9],[10.1,170.1],[8.6,175.5],[16.5,153.5],[18.6,151.4],[23.4,126.6],[8.9,181.1],[32.2,137.8],[16.5,153.5],[12.1,157.9],[28.2,141.8],[16.5,153.5],[14.3,155.7],[11.4,147.4],[11.6,164.9],[15.9,153.9],[11.6,164.9],[11.2,144.7],[11.6,164.9],[11.1,186.0],[22.0,145.9],[11.6,164.9],[9.5,174.9],[4.5,189.3],[4.5,189.3],[4.5,189.3],[4.5,189.3],[4.5,189.3],[4.6,197.9],[4.6,197.9],[4.6,197.9],[4.6,197.9],[4.6,197.9],[7.5,165.6],[7.5,165.6],[7.5,165.6],[7.5,165.6],[7.5,165.6],[7.8,162.1],[7.8,162.1],[7.8,162.1],[7.8,162.1],[7.8,162.1],[5.7,180.3],[5.7,180.3],[5.7,180.3],[5.7,180.3],[5.7,180.3],[4.6,195.5],[4.6,195.5],[4.6,195.5],[4.6,195.5],[4.6,195.5],[9.9,161.8],[9.9,161.8],[9.9,161.8],[9.9,161.8],[9.9,161.8],[4.5,176.5],[4.5,176.5],[4.5,176.5],[4.5,176.5],[4.5,176.5],[5.7,121.8],[5.7,121.8],[5.7,121.8],[5.7,121.8],[5.7,121.8],[6.9,181.7],[6.9,181.7],[6.9,181.7],[6.9,181.7],[6.9,181.7],[6.7,181.7],[6.7,181.7],[6.7,181.7],[6.7,181.7],[6.7,181.7],[6.1,195.2],[6.1,195.2],[6.1,195.2],[6.1,195.2],[6.1,195.2],[7.0,186.7],[7.0,186.7],[7.0,186.7],[7.0,186.7],[7.0,186.7],[5.5,187.4],[5.5,187.4],[5.5,187.4],[5.5,187.4],[5.5,187.4],[8.7,159.3],[8.7,159.3],[8.7,159.3],[8.7,159.3],[8.7,159.3],[10.4,159.3],[10.4,159.3],[10.4,159.3],[10.4,159.3],[10.4,159.3],[7.8,159.0],[7.8,159.0],[7.8,159.0],[7.8,159.0],[7.8,159.0],[6.7,174.0],[6.7,174.0],[6.7,174.0],[6.7,174.0],[6.7,174.0],[5.8,188.4],[5.8,188.4],[5.8,188.4],[5.8,188.4],[5.8,188.4],[6.3,188.4],[6.3,188.4],[6.3,188.4],[6.3,188.4],[6.3,188.4],[7.6,169.6],[7.6,169.6],[7.6,169.6],[7.6,169.6],[7.6,169.6],[8.2,170.2],[8.2,170.2],[8.2,170.2],[8.2,170.2],[8.2,170.2],[10.8,158.3],[10.8,158.3],[10.8,158.3],[10.8,158.3],[10.8,158.3],[9.4,168.1],[9.4,168.1],[9.4,168.1],[9.4,168.1],[9.4,168.1],[11.8,160.6],[11.8,160.6],[11.8,160.6],[11.8,160.6],[11.8,160.6],[8.9,171.5],[8.9,171.5],[8.9,171.5],[8.9,171.5],[8.9,171.5],[12.3,146.1],[12.3,146.1],[12.3,146.1],[12.3,146.1],[12.3,146.1],[12.8,158.1],[12.8,158.1],[12.8,158.1],[12.8,158.1],[12.8,158.1],[14.2,146.2],[14.2,146.2],[14.2,146.2],[14.2,146.2],[14.2,146.2],[12.0,143.3],[12.0,143.3],[12.0,143.3],[12.0,143.3],[12.0,143.3],[9.9,159.5],[9.9,159.5],[9.9,159.5],[9.9,159.5],[9.9,159.5],[9.5,174.8],[9.5,174.8],[9.5,174.8],[9.5,174.8],[9.5,174.8],[10.2,154.8],[10.2,154.8],[10.2,154.8],[10.2,154.8],[10.2,154.8],[11.7,154.6],[11.7,154.6],[11.7,154.6],[11.7,154.6],[11.7,154.6],[11.2,160.7],[11.2,160.7],[11.2,160.7],[11.2,160.7],[11.2,160.7],[11.9,140.8],[11.9,140.8],[11.9,140.8],[11.9,140.8],[11.9,140.8],[9.6,155.6],[9.6,155.6],[9.6,155.6],[9.6,155.6],[9.6,155.6],[11.3,158.5],[11.3,158.5],[11.3,158.5],[11.3,158.5],[11.3,158.5],[0.0,214.6],[0.0,214.6],[0.0,214.6],[0.0,214.6],[0.0,214.6],[4.0,140.0],[1.9,142.0],[5.9,145.0],[0.0,195.0],[11.2,165.0],[8.2,162.0],[5.2,170.0],[6.9,185.0],[5.2,175.0],[20.0,158.0],[3.0,200.0],[3.0,200.0],[20.8,167.0],[17.9,167.0],[15.3,189.0],[0.0,175.0],[0.0,190.0],[8.3,162.0],[5.7,184.0],[6.4,182.0],[5.8,189.0],[9.4,159.0],[9.5,162.0],[7.6,163.0],[9.0,160.0],[10.3,162.0],[9.0,151.0],[0.0,163.8],[8.1,175.1],[3.6,179.9],[7.8,175.5],[4.1,156.8],[6.5,164.8],[7.9,164.0],[9.7,172.3],[9.9,166.6],[5.3,191.8],[11.7,159.2],[7.5,170.2],[5.8,192.9],[0.0,163.8],[8.1,175.1],[3.6,179.9],[7.8,175.5],[4.1,156.8],[6.5,164.8],[7.9,164.0],[9.7,172.3],[9.9,166.6],[5.3,191.8],[11.7,159.2],[7.5,170.2],[5.8,192.9],[0.0,163.8],[8.1,175.1],[3.6,179.9],[7.8,175.5],[4.1,156.8],[6.5,164.8],[7.9,164.0],[9.7,172.3],[9.9,166.6],[5.3,191.8],[11.7,159.2],[7.5,170.2],[5.8,192.9],[0.0,163.8],[8.1,175.1],[3.6,179.9],[7.8,175.5],[4.1,156.8],[6.5,164.8],[7.9,164.0],[9.7,172.3],[9.9,166.6],[5.3,191.8],[11.7,159.2],[7.5,170.2],[5.8,192.9],[0.0,163.8],[8.1,175.1],[3.6,179.9],[7.8,175.5],[4.1,156.8],[6.5,164.8],[7.9,164.0],[9.7,172.3],[9.9,166.6],[5.3,191.8],[11.7,159.2],[7.5,170.2],[5.8,192.9],[11.6,162.0],[11.6,162.0],[11.6,162.0],[10.3,162.0],[11.6,162.0],[11.6,162.0],[11.6,162.0],[11.6,162.0],[11.6,162.0],[11.6,162.0],[11.6,162.0],[11.6,162.0],[11.6,162.0],[10.3,162.0],[14.3,157.0],[13.9,157.0],[11.6,157.0],[14.3,157.0],[13.9,157.0],[11.6,157.0],[14.3,157.0],[13.9,157.0],[11.6,157.0],[14.3,157.0],[13.9,157.0],[11.6,157.0],[13.1,145.0],[12.2,145.0],[3.9,210.0],[3.9,201.0],[3.9,210.0],[3.9,210.0],[3.9,210.0],[3.9,201.0],[3.9,201.0],[3.9,201.0],[8.5,178.0],[8.5,178.0],[8.9,168.0],[8.5,178.0],[8.5,178.0],[8.9,168.0],[8.9,168.0],[8.9,168.0],[1.7,206.0],[1.7,206.0],[1.7,206.0],[1.7,206.0],[5.5,179.0],[5.5,179.0],[5.5,179.0],[5.5,179.0],[10.9,154.0],[10.9,154.0],[10.9,154.0],[10.9,154.0],[10.9,154.0],[10.9,154.0],[10.9,154.0],[10.9,154.0],[0.0,218.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,185.7],[0.0,197.0],[0.0,197.0],[0.0,197.0],[0.0,197.0],[0.0,197.0],[0.0,197.0],[0.0,197.0],[0.0,194.0],[0.0,194.0],[0.0,194.0],[0.0,194.0],[0.0,193.0],[0.0,193.0],[0.0,191.0],[0.0,191.0],[0.0,191.0],[0.0,191.0],[0.0,191.0],[0.0,191.0],[0.0,198.0],[0.0,198.0],[0.0,198.0],[0.0,198.0],[0.0,193.0],[0.0,193.0],[0.0,193.0],[0.0,193.0],[0.0,193.0],[0.0,193.0],[0.0,180.0],[0.0,180.0],[0.0,181.0],[0.0,181.0],[0.0,184.0],[0.0,184.0],[0.0,183.0],[0.0,183.0],[0.0,184.0],[0.0,184.0],[0.0,186.0],[0.0,186.0],[0.0,187.0],[0.0,187.0],[0.0,182.0],[0.0,182.0],[0.0,186.0],[0.0,186.0],[0.0,203.5],[0.0,203.5],[0.0,192.0],[0.0,203.5],[0.0,203.5],[0.0,203.5],[0.0,203.5],[0.0,192.0],[0.0,192.0],[0.0,203.5],[0.0,203.5],[0.0,192.0],[0.0,203.5],[0.0,203.5],[0.0,203.5],[0.0,192.0],[0.0,203.5],[0.0,192.0],[0.0,192.0],[0.0,203.5],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,203.5],[0.0,192.0],[0.0,192.0],[0.0,203.5],[0.0,192.0],[0.0,203.5],[0.0,203.5],[0.0,192.0],[0.0,192.0],[0.0,203.5],[0.0,192.0],[0.0,192.0],[0.0,203.5],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,203.5],[0.0,192.0],[0.0,203.5],[0.0,192.0],[0.0,192.0],[0.0,203.5],[0.0,203.5],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,203.5],[0.0,203.5],[0.0,203.5],[0.0,203.5],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,203.5],[0.0,203.5],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,203.5],[0.0,203.5],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,203.5],[0.0,192.0],[0.0,203.5],[0.0,203.5],[0.0,203.5],[0.0,203.5],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,186.0],[0.0,186.0],[0.0,186.0],[0.0,186.0],[0.0,186.0],[0.0,192.0],[0.0,192.0],[0.0,186.0],[0.0,186.0],[0.0,185.0],[0.0,200.0],[0.0,200.0],[0.0,200.0],[0.0,200.0],[0.0,200.0],[0.0,173.0],[0.0,173.0],[0.0,173.0],[0.0,173.0],[0.0,173.0],[0.0,173.0],[0.0,203.0],[0.0,203.0],[0.0,203.0],[0.0,203.0],[0.0,203.0],[0.0,203.0],[0.0,186.0],[0.0,186.0],[0.0,186.0],[0.0,186.0],[0.0,186.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,186.0],[0.0,186.0],[0.0,186.0],[0.0,186.0],[0.0,185.0],[0.0,185.0],[0.0,185.0],[0.0,185.0],[0.0,185.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,203.0],[0.0,203.0],[0.0,189.0],[0.0,200.0],[0.0,200.0],[0.0,200.0],[0.0,173.0],[0.0,185.0],[0.0,185.0],[0.0,185.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,185.0],[0.0,185.0],[0.0,186.0],[0.0,185.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,192.0],[0.0,189.0],[0.0,189.0],[0.0,189.0],[0.0,189.0],[0.0,189.0],[0.0,189.0],[0.0,203.0],[0.0,203.0],[0.0,203.0],[0.0,203.0],[0.0,185.0],[0.0,192.0],[0.0,146.0],[0.0,146.0],[9.0,210.0],[19.0,179.0],[10.0,220.0],[9.0,202.0],[18.0,168.0],[22.0,168.0],[18.0,158.0],[6.0,214.0],[7.0,190.0],[15.0,175.0],[6.0,200.0],[10.0,168.0],[10.0,196.0],[12.0,167.0],[11.0,174.0],[6.0,201.0],[5.0,190.0],[7.0,191.0],[9.0,172.0],[8.0,194.0],[12.0,182.0],[11.0,180.0],[11.0,203.0],[6.0,186.0],[6.0,210.0],[9.0,188.0],[9.0,174.0],[11.0,193.0],[5.0,179.0],[8.0,186.0],[13.0,181.0],[10.0,170.0],[11.0,182.0],[6.0,237.0],[7.0,177.0],[11.0,210.0],[6.0,195.0],[12.0,168.0],[13.0,183.0],[9.0,180.0],[10.0,196.0],[6.0,193.0],[11.0,176.0],[9.0,201.0],[6.0,247.0],[8.0,178.0],[9.0,193.0],[3.0,202.0],[11.0,221.0],[3.0,196.0],[8.0,178.0],[8.0,184.0],[8.0,178.0],[7.0,200.0],[13.0,176.0],[10.0,212.0],[8.0,178.0],[16.0,158.0],[11.0,199.0],[8.0,178.0],[5.0,195.0],[11.0,220.0],[16.0,167.0],[11.0,199.0],[7.0,183.0],[8.0,191.0],[10.0,171.0],[10.0,178.0],[7.0,168.0],[3.0,182.0],[11.0,181.0],[12.0,174.0],[8.0,192.0],[8.0,195.0],[9.0,193.0],[9.0,193.0],[10.0,180.0],[10.0,178.0],[8.0,179.0],[8.0,127.0],[3.0,182.0],[7.0,178.0],[15.0,181.0],[7.0,191.0],[13.0,164.0],[8.0,178.0],[9.0,194.0],[6.0,195.0],[2.0,171.0],[8.0,202.0],[8.0,178.0],[10.0,172.0],[9.0,193.0],[6.0,189.0],[10.0,216.0],[6.0,199.0],[8.0,197.0],[10.0,202.0],[9.0,200.0],[8.0,192.0],[6.0,196.0],[7.0,201.0],[6.0,176.0],[7.0,228.0],[7.0,185.0],[6.0,213.0],[7.0,221.0],[6.0,246.9],[8.0,178.5],[9.1,193.3],[3.4,202.5],[10.5,221.4],[3.1,195.7],[8.0,178.5],[7.9,184.4],[8.0,178.5],[7.4,200.3],[12.6,175.8],[9.9,211.5],[8.0,178.5],[16.1,158.1],[10.8,199.0],[8.0,178.1],[5.0,195.4],[11.0,219.7],[15.6,166.7],[10.6,198.7],[7.1,182.9],[8.4,190.7],[10.4,170.6],[9.6,177.6],[7.2,168.3],[3.4,181.9],[11.1,180.8],[11.9,173.8],[8.5,191.6],[8.1,194.9],[9.1,193.3],[9.1,193.3],[10.0,180.2],[10.4,177.9],[8.0,178.9],[8.0,127.3],[3.4,181.9],[7.5,178.1],[15.0,181.4],[7.0,190.6],[12.8,163.6],[8.0,178.5],[9.2,193.8],[5.5,194.9],[2.2,171.2],[7.8,201.7],[8.0,178.1],[10.4,171.6],[9.1,193.3],[6.5,188.6],[9.0,209.7],[18.8,178.8],[10.1,220.1],[8.8,201.9],[18.3,167.5],[22.1,167.8],[17.9,158.4],[6.2,213.5],[6.7,190.2],[15.0,175.1],[6.3,200.0],[10.0,167.9],[9.8,196.0],[11.6,166.6],[10.9,173.5],[6.0,201.3],[4.6,190.5],[6.6,191.3],[9.5,172.4],[8.3,193.8],[11.7,181.6],[10.7,180.3],[11.3,203.2],[6.1,186.4],[5.7,209.7],[9.2,187.6],[8.9,174.0],[11.0,193.3],[5.5,178.9],[8.5,185.8],[12.6,181.2],[10.1,169.9],[11.5,182.5],[5.8,236.7],[7.0,177.4],[11.1,209.7],[5.9,195.5],[12.2,168.4],[12.7,183.2],[8.9,179.6],[10.4,196.0],[6.1,192.7],[11.3,175.6],[8.6,200.6]];
/* Rango de cada columna en las 1.030 mezclas (mínimo y máximo del CSV): los controles del tablero */
const RANGO = {"cemento": [102.0, 540.0], "escoria": [0.0, 359.4], "ceniza": [0.0, 200.1], "agua": [121.75, 247.0], "aditivo": [0.0, 32.2], "grava": [801.0, 1145.0], "arena": [594.0, 992.6], "edad": [1.0, 365.0]};
const NOMBRE = { cemento: 'cemento', escoria: 'escoria', ceniza: 'ceniza', agua: 'agua', aditivo: 'aditivo', grava: 'grava', arena: 'arena', edad: 'edad' };
const ROJO_A = '#D6204E';
/* De azul (valor bajo) a rojo (valor alto) */
function tono(u) {
  const a = [29, 78, 216], b = [214, 32, 78], c = a.map((v, i) => Math.round(v + (b[i] - v) * Math.max(0, Math.min(1, u))));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}
const corr = (a, b) => { const n = a.length, ma = suma(a) / n, mb = suma(b) / n; let sab = 0, sa = 0, sb = 0; for (let i = 0; i < n; i++) { sab += (a[i] - ma) * (b[i] - mb); sa += (a[i] - ma) ** 2; sb += (b[i] - mb) ** 2; } return sab / Math.sqrt(sa * sb); };
const c1 = v => coma(v.toFixed(1));
/* Las columnas de mayor a menor importancia */
const ORDEN_IMP = () => Object.entries(DS.imp).sort((a, b) => b[1] - a[1]).map(e => e[0]);
/* Un enjambre: puntos [x, u] en una fila; los que caen juntos se apilan hacia arriba y abajo */
function enjambre(g, pts, X, yc, alto, r, color) {
  const cub = {};
  pts.map((p, i) => [p, i]).sort((a, b) => a[0][0] - b[0][0]).forEach(([p]) => {
    const x = X(p[0]), k = Math.round(x / (r * 1.7)), n = cub[k] = (cub[k] || 0) + 1;
    let dy = Math.ceil((n - 1) / 2) * r * 1.6 * (n % 2 ? 1 : -1);
    if (Math.abs(dy) > alto / 2) dy = (dy > 0 ? 1 : -1) * (alto / 2 - (n % 5));
    S('circle', { cx: x, cy: yc + dy, r, fill: color ? color(p) : '#9AA4B2', 'fill-opacity': .9 }, g);
  });
}

Object.assign(HOOKS, {
  /* Una fila real: lo que lleva un metro cúbico de esa mezcla, sus días y su resistencia */
  mezcla(slide) {
    const R = DS.fila_ejemplo, svg = lienzo(slide.querySelector('#mzHost'), 1760, 600); puntas(svg);
    const ing = ['cemento', 'escoria', 'ceniza', 'agua', 'aditivo', 'grava', 'arena'];
    const col = { cemento: '#6B7280', escoria: '#A16207', ceniza: '#B9ADB2', agua: AZUL, aditivo: '#7C3AED', grava: '#57534E', arena: '#D6A85C' };
    const total = suma(ing.map(c => R[c])), x0 = 70, y0 = 60, H = 500, W = 230;
    T(svg, x0 + W / 2, 40, '1 m³ de concreto', F(700, 28), 'middle');
    let y = y0; const mid = {};
    ing.forEach(c => { const h = R[c] / total * H; if (h > 0) S('rect', { x: x0, y, width: W, height: Math.max(h, 3), fill: col[c], stroke: '#fff', 'stroke-width': 1.5 }, svg); mid[c] = y + Math.max(h, 3) / 2; y += h; });
    S('rect', { x: x0, y: y0, width: W, height: H, fill: 'none', stroke: TINTA, 'stroke-width': 3, rx: 4 }, svg);
    ing.forEach((c, i) => {
      const ly = 84 + i * 72, cero = R[c] === 0;
      if (!cero) S('polyline', { points: `${x0 + W},${mid[c]} ${x0 + W + 40},${mid[c]} ${x0 + W + 70},${ly - 9} ${x0 + W + 86},${ly - 9}`, fill: 'none', stroke: '#B9ADB2', 'stroke-width': 2 }, svg);
      T(svg, x0 + W + 96, ly, c, F(700, 32, cero ? APAGADO : TINTA), 'start');
      T(svg, x0 + W + 300, ly, fmm(R[c], R[c] % 1 ? 1 : 0) + ' kg', FM(700, 32, cero ? APAGADO : col[c]), 'start');
    });
    T(svg, x0 + W + 96, 84 + 7 * 72 - 6, 'Suma: ' + Math.round(total).toLocaleString('de') + ' kg', F(600, 26, TENUE), 'start');
    const g1 = paso(svg, 1);
    T(g1, 905, 260, '+', F(800, 70, TENUE), 'middle');
    S('rect', { x: 970, y: 170, width: 260, height: 190, rx: 18, fill: '#fff', stroke: PIZARRA, 'stroke-width': 3 }, g1);
    T(g1, 1100, 220, 'curado', F(600, 28, TENUE), 'middle');
    T(g1, 1100, 300, String(R.edad), FD(84, TINTA), 'middle');
    T(g1, 1100, 344, 'días', F(600, 28, TENUE), 'middle');
    const g2 = paso(svg, 2);
    fl(g2, 1250, 265, 1340, 265, { col: UDLA, id: 'flR' });
    S('rect', { x: 1360, y: 130, width: 380, height: 270, rx: 18, fill: UDLA }, g2);
    T(g2, 1550, 180, 'resistencia', F(600, 30, '#fff'), 'middle');
    T(g2, 1550, 280, coma(R.resistencia), FD(96, '#fff'), 'middle');
    T(g2, 1550, 330, 'MPa', F(700, 32, '#fff'), 'middle');
    T(g2, 1550, 372, 'unos ' + Math.round(R.resistencia * 10.197) + ' kg por cm²', F(500, 25, '#fff'), 'middle');
    T(g2, 1550, 450, 'la presión que aguantó', F(500, 27, TENUE), 'middle');
    T(g2, 1550, 486, 'un cilindro antes de romperse', F(500, 27, TENUE), 'middle');
  },

  /* Ejercicio 1: el error medio de la recta y del bosque */
  maeBarras(slide) {
    const M = DS.metricas;
    barrasH(slide.querySelector('#maHost'), 980, [['Recta', M.lin[0], PIZARRA, 'regresión lineal'], ['Bosque', M.rf[0], UDLA, 'bosque aleatorio']], { paso: 150, alto: 70, fs: 34, x0: 260, r: 190, max: M.lin[0] * 1.05, vfmt: v => coma(v.toFixed(2)) + ' MPa' });
  },

  /* De una mezcla al modelo: el tamaño de los valores de agua en las 206 mezclas, su promedio, y lo mismo con cada columna */
  importancia(slide) {
    const host = slide.querySelector('#imHost'), cols = ORDEN_IMP(), ag = DS.abejas.agua.map(p => Math.abs(p[0]));
    const tope = Math.max(...ag, ...Object.values(DS.imp)) * 1.04;
    alPaso(slide, p => {
      const svg = lienzo(host, 1760, 560), x0 = 250, ancho = 1300, fila = 58, t = 14, X = v => x0 + v / tope * ancho;
      [0, 2, 4, 6, 8, 10].filter(v => v <= tope).forEach(v => { S('line', { x1: X(v), x2: X(v), y1: t, y2: t + fila * 8, stroke: '#EEE6E9', 'stroke-width': 2 }, svg); T(svg, X(v), t + fila * 8 + 34, coma(v), FM(500, 22, TENUE)); });
      T(svg, x0 + ancho / 2, t + fila * 8 + 70, 'tamaño del valor de Shapley, en MPa (sin signo)', F(500, 24, TENUE));
      cols.forEach((c, i) => {
        const yc = t + i * fila + fila / 2, es = c === 'agua', top3 = i < 3;
        if (!es && p < 2) { T(svg, x0 - 18, yc + 11, c, F(600, 30, APAGADO), 'end'); return; }
        T(svg, x0 - 18, yc + 11, c, F(700, 30, p >= 3 && top3 ? UDLA : TINTA), 'end');
        if (es && p < 2) {
          const g = S('g', {}, svg);
          ag.forEach((v, k) => S('circle', { cx: X(v), cy: yc + (azar(k + 7) - .5) * 40, r: 5, fill: p ? '#CFC4C8' : AZUL, 'fill-opacity': .75 }, g));
          const m = suma(ag) / ag.length;
          if (p >= 1) { S('rect', { x: x0, y: yc - 18, width: X(m) - x0, height: 36, rx: 5, fill: AZUL }, svg); T(svg, X(m) + 14, yc + 11, coma(m.toFixed(2)) + ' MPa', FM(700, 30, AZUL), 'start'); }
          else { S('line', { x1: X(m), x2: X(m), y1: yc - 30, y2: yc + 30, stroke: TINTA, 'stroke-width': 4 }, svg); rotulo(svg, X(m) + 10, yc - 34, 'promedio ' + coma(m.toFixed(2)), F(700, 26), 'start'); }
          return;
        }
        const v = DS.imp[c], col = p >= 3 ? (top3 ? UDLA : BARRA) : (es ? AZUL : '#9AA4B2');
        S('rect', { x: x0, y: yc - 18, width: Math.max(3, X(v) - x0), height: 36, rx: 5, fill: col }, svg);
        T(svg, X(v) + 14, yc + 11, coma(v.toFixed(2)), FM(700, 28, p >= 3 && top3 ? UDLA : TINTA), 'start');
      });
    });
  },

  /* El enjambre: una fila por columna, un punto por mezcla de prueba */
  abejas(slide) {
    const host = slide.querySelector('#abHost'), cols = ORDEN_IMP();
    const todos = cols.flatMap(c => DS.abejas[c].map(p => p[0])), lo = Math.floor(Math.min(...todos) / 5) * 5, hi = Math.ceil(Math.max(...todos) / 5) * 5;
    alPaso(slide, p => {
      const svg = lienzo(host, 1760, 600), x0 = 220, x1 = 1520, fila = 64, t = 30, X = v => x0 + (v - lo) / (hi - lo) * (x1 - x0);
      for (let v = lo; v <= hi; v += 5) { S('line', { x1: X(v), x2: X(v), y1: t, y2: t + fila * 8, stroke: v === 0 ? TINTA : '#EEE6E9', 'stroke-width': v === 0 ? 3 : 1.5 }, svg); T(svg, X(v), t + fila * 8 + 32, (v > 0 ? '+' : '') + coma(v), FM(500, 22, TENUE)); }
      T(svg, X(lo) + 10, t + fila * 8 + 70, '← le resta resistencia', F(700, 25, TENUE), 'start');
      T(svg, X(hi) - 10, t + fila * 8 + 70, 'le suma resistencia →', F(700, 25, TENUE), 'end');
      T(svg, X(0), t + fila * 8 + 70, 'valor de Shapley (MPa)', F(500, 24, TENUE), 'middle');
      cols.forEach((c, i) => {
        const yc = t + i * fila + fila / 2, ver = c === 'agua' || p >= 2;
        T(svg, x0 - 22, yc + 10, c, F(700, 30, ver ? (p >= 3 && c === 'agua' ? UDLA : TINTA) : APAGADO), 'end');
        if (!ver) return;
        const g = S('g', p >= 3 && c !== 'agua' ? { opacity: .25 } : {}, svg);
        enjambre(g, DS.abejas[c], X, yc, fila - 8, 4, p >= 1 ? q => tono(q[1]) : null);
      });
      if (p >= 1) {
        const lx = 1580, ly = 120; S('defs', {}, svg).innerHTML = '<linearGradient id="gAb" x1="0" x2="0" y1="1" y2="0"><stop offset="0" stop-color="' + tono(0) + '"/><stop offset="1" stop-color="' + tono(1) + '"/></linearGradient>';
        S('rect', { x: lx, y: ly, width: 26, height: 300, rx: 6, fill: 'url(#gAb)' }, svg);
        T(svg, lx + 40, ly + 20, 'valor alto', F(700, 24, tono(1)), 'start'); T(svg, lx + 40, ly + 296, 'valor bajo', F(700, 24, tono(0)), 'start');
        T(svg, lx + 40, ly + 160, 'de la', F(500, 22, TENUE), 'start'); T(svg, lx + 40, ly + 186, 'columna', F(500, 22, TENUE), 'start');
      }
      if (p >= 3) {
        const ya = t + cols.indexOf('agua') * fila;
        S('rect', { x: x0 - 140, y: ya + 2, width: x1 - x0 + 150, height: fila - 4, rx: 10, fill: 'none', stroke: UDLA, 'stroke-width': 3 }, svg);
      }
    });
  },

  /* Solución 3: las tres que más pesan y el agua contra su valor de Shapley */
  sol3(slide) {
    const cols = ORDEN_IMP();
    barrasH(slide.querySelector('#s3Bar'), 780, cols.map((c, i) => [c, DS.imp[c], i < 3 ? UDLA : BARRA]), { paso: 50, alto: 34, fs: 27, x0: 170, r: 120, vfmt: v => coma(v.toFixed(1)) });
    const svg = lienzo(slide.querySelector('#s3Dep'), 860, 400), pts = DS.dep_agua;
    const e = ejes(svg, { W: 860, H: 400, m: { l: 90, r: 20, t: 50, b: 80 }, x0: 120, x1: 250, y0: -10, y1: 12, xticks: [130, 160, 190, 220, 250], yticks: [-10, -5, 0, 5, 10], xlabel: 'agua de la mezcla (kg por m³)', ylabel: 'valor de Shapley del agua (MPa)' });
    S('line', { x1: e.m.l, x2: e.m.l + e.iw, y1: e.Y(0), y2: e.Y(0), stroke: TINTA, 'stroke-width': 2.5 }, svg);
    const g = dentro(svg, e);
    pts.forEach(([x, y]) => S('circle', { cx: e.X(x), cy: e.Y(y), r: 6, fill: tono((x - 121.75) / (247 - 121.75)), 'fill-opacity': .75 }, g));
    rotulo(svg, e.m.l + e.iw - 10, e.m.t + 40, 'correlación ' + coma(corr(pts.map(q => q[0]), pts.map(q => q[1])).toFixed(2)), F(700, 28, UDLA), 'end');
  },

  /* Dependencia: el aporte de la edad en cada mezcla de prueba, contra sus días */
  dependencia(slide) {
    const host = slide.querySelector('#deHost'), pts = DS.dep_edad, L = v => Math.log(v);
    alPaso(slide, p => {
      const svg = lienzo(host, 1760, 580); puntas(svg);
      const e = ejes(svg, { W: 1760, H: 580, m: { l: 110, r: 40, t: 50, b: 84 }, x0: L(0.8), x1: L(420), y0: -22, y1: 16, yticks: [-20, -10, 0, 10], yfmt: v => (v > 0 ? '+' : '') + coma(v), xlabel: 'días de curado de la mezcla', ylabel: 'valor de Shapley de la edad (MPa)' });
      [1, 3, 7, 14, 28, 56, 90, 180, 365].forEach(d => { S('line', { x1: e.X(L(d)), x2: e.X(L(d)), y1: e.m.t + e.ih, y2: e.m.t + e.ih + 8, stroke: TENUE, 'stroke-width': 2 }, svg); T(svg, e.X(L(d)), e.m.t + e.ih + 34, String(d), FM(600, 22, TENUE)); });
      S('line', { x1: e.m.l, x2: e.m.l + e.iw, y1: e.Y(0), y2: e.Y(0), stroke: TINTA, 'stroke-width': 2.5 }, svg);
      const g = dentro(svg, e), uno = pts[0];
      const px = (d, i) => e.X(L(d)) + (azar(i + 3) - .5) * 18;
      if (p >= 1) pts.forEach(([d, s], i) => S('circle', { cx: px(d, i), cy: e.Y(s), r: 7, fill: '#9AA4B2', 'fill-opacity': .7 }, g));
      S('circle', { cx: px(uno[0], 0), cy: e.Y(uno[1]), r: 13, fill: UDLA, stroke: '#fff', 'stroke-width': 3 }, svg);
      if (p === 0) {
        fl(svg, px(uno[0], 0) + 200, e.Y(uno[1]) - 70, px(uno[0], 0) + 22, e.Y(uno[1]) - 8, { col: UDLA, id: 'flR' });
        rotulo(svg, px(uno[0], 0) + 210, e.Y(uno[1]) - 76, 'Una mezcla de ' + uno[0] + ' días: la edad le resta ' + c1(-uno[1]) + ' MPa', F(700, 30, UDLA), 'start');
      }
      if (p >= 2) {
        rotulo(svg, e.m.l + 20, e.Y(0) + 40, 'debajo de la línea: la edad le resta', F(700, 26, TENUE), 'start');
        rotulo(svg, e.m.l + 20, e.Y(0) - 18, 'encima: le suma', F(700, 26, TENUE), 'start');
        const M = Object.entries(DS.edad_media).map(([d, v]) => [+d, v]).sort((a, b) => a[0] - b[0]);
        S('polyline', { points: M.map(([d, v]) => `${e.X(L(d))},${e.Y(v)}`).join(' '), fill: 'none', stroke: UDLA, 'stroke-width': 5, 'stroke-linejoin': 'round' }, svg);
        rotulo(svg, e.X(L(365)) - 10, e.Y(DS.edad_media['365']) - 24, 'promedio por día', F(700, 26, UDLA), 'end');
      }
      if (p >= 3) {
        const y28 = pts.filter(q => q[0] === 28).map(q => q[1]), a = Math.min(...y28), b = Math.max(...y28), x = e.X(L(28));
        S('rect', { x: x - 26, y: e.Y(b) - 14, width: 52, height: e.Y(a) - e.Y(b) + 28, rx: 14, fill: 'none', stroke: NAR, 'stroke-width': 4 }, svg);
        rotulo(svg, x + 40, e.Y(a) + 40, 'A los mismos 28 días: de ' + c1(a) + ' a ' + c1(b) + ' MPa', F(700, 28, NAR), 'start');
      }
    });
  },

  /* Solución 4: el aporte promedio de la edad, día por día */
  curvaEdad(slide) {
    const svg = lienzo(slide.querySelector('#ceHost'), 1060, 480), L = v => Math.log(v);
    const M = Object.entries(DS.edad_media).map(([d, v]) => [+d, v]).sort((a, b) => a[0] - b[0]);
    const e = ejes(svg, { W: 1060, H: 480, m: { l: 100, r: 30, t: 50, b: 84 }, x0: L(2.2), x1: L(420), y0: -24, y1: 18, yticks: [-20, -10, 0, 10], yfmt: v => (v > 0 ? '+' : '') + coma(v), xlabel: 'días de curado', ylabel: 'aporte promedio de la edad (MPa)' });
    [3, 7, 14, 28, 56, 90, 180, 365].forEach(d => T(svg, e.X(L(d)), e.m.t + e.ih + 34, String(d), FM(600, 22, TENUE)));
    S('rect', { x: e.X(L(56)), y: e.m.t, width: e.m.l + e.iw - e.X(L(56)), height: e.ih, fill: '#E9F6EE' }, svg);
    T(svg, e.X(L(56)) + 16, e.m.t + e.ih - 20, 'desde 56 días: casi plano', F(700, 26, VERDE), 'start');
    S('line', { x1: e.m.l, x2: e.m.l + e.iw, y1: e.Y(0), y2: e.Y(0), stroke: TINTA, 'stroke-width': 2.5 }, svg);
    S('polyline', { points: M.map(([d, v]) => `${e.X(L(d))},${e.Y(v)}`).join(' '), fill: 'none', stroke: UDLA, 'stroke-width': 5, 'stroke-linejoin': 'round' }, svg);
    M.forEach(([d, v]) => { const k = [3, 7, 28, 56, 90].includes(d); S('circle', { cx: e.X(L(d)), cy: e.Y(v), r: k ? 10 : 6, fill: k ? UDLA : '#fff', stroke: UDLA, 'stroke-width': 3 }, svg); if (k) { const pos = { 3: [16, 40, 'start'], 7: [16, 40, 'start'], 28: [-16, -16, 'end'], 56: [-16, -18, 'end'], 90: [0, 44, 'middle'] }[d]; rotulo(svg, e.X(L(d)) + pos[0], e.Y(v) + pos[1], (v > 0 ? '+' : '') + c1(v), FM(700, 28, UDLA), pos[2]); } });
  },

  /* La letra chica 1: Shapley explica al modelo, no al concreto */
  letra1(slide) {
    const svg = lienzo(slide.querySelector('#l1Host'), 1760, 560); puntas(svg);
    caja(svg, { x: 20, y: 80, w: 360, h: 170, lineas: ['Las 1.030 mezclas', 'del laboratorio'], fs: 34 });
    fl(svg, 390, 165, 500, 165, {});
    caja(svg, { x: 510, y: 80, w: 360, h: 170, lineas: ['El bosque', 'lo que aprendió'], fs: 34, stroke: UDLA });
    const g1 = paso(svg, 1);
    fl(g1, 880, 165, 990, 165, { col: UDLA, id: 'flR' });
    caja(g1, { x: 1000, y: 80, w: 400, h: 170, lineas: ['Valores de Shapley', 'reparten su predicción'], fs: 34, stroke: UDLA, color: UDLA });
    const g2 = paso(svg, 2);
    caja(g2, { x: 1000, y: 360, w: 400, h: 170, lineas: ['El concreto real', 'por qué se endurece'], fs: 34, stroke: VERDE, color: VERDE, fill: '#F2FAF5' });
    S('line', { x1: 1200, y1: 260, x2: 1200, y2: 350, stroke: PIZARRA, 'stroke-width': 4, 'stroke-dasharray': '10 10' }, g2);
    S('circle', { cx: 1200, cy: 305, r: 30, fill: '#fff', stroke: UDLA, 'stroke-width': 4 }, g2);
    T(g2, 1200, 318, '?', F(800, 38, UDLA));
    const g3 = paso(svg, 3);
    fl(g3, 1496, 445, 1412, 445, { col: VERDE, id: 'flV' });
    caja(g3, { x: 1500, y: 390, w: 250, h: 110, lineas: ['Laboratorio', 'química, ensayos'], fs: 28, stroke: VERDE, color: VERDE });
  },

  /* La letra chica 2: el aditivo y el agua se mueven juntos */
  letra2(slide) {
    const host = slide.querySelector('#l2Host');
    alPaso(slide, p => {
      const svg = lienzo(host, 1760, 580);
      const e = ejes(svg, { W: 1100, H: 580, m: { l: 100, r: 20, t: 50, b: 84 }, x0: -1, x1: 34, y0: 115, y1: 255, xticks: [0, 5, 10, 15, 20, 25, 30], yticks: [120, 160, 200, 240], xlabel: 'aditivo (kg por m³)', ylabel: 'agua (kg por m³)' });
      const g = dentro(svg, e), sin = ADAG.filter(q => q[0] === 0), con = ADAG.filter(q => q[0] > 0);
      ADAG.forEach(([a, w], i) => S('circle', { cx: e.X(a) + (a === 0 ? (azar(i) - .5) * 14 : 0), cy: e.Y(w), r: 6, fill: p >= 1 ? (a === 0 ? '#9AA4B2' : '#7C3AED') : PIZARRA, 'fill-opacity': .55 }, g));
      if (p >= 1) {
        const ms = suma(sin.map(q => q[1])) / sin.length, mc = suma(con.map(q => q[1])) / con.length;
        const x = 1180;
        T(svg, x, 120, 'Sin aditivo', F(700, 32, PIZARRA), 'start'); T(svg, x, 160, sin.length + ' mezclas', F(500, 26, TENUE), 'start');
        T(svg, x, 230, Math.round(ms) + ' kg de agua', FD(60, PIZARRA), 'start');
        T(svg, x, 320, 'Con aditivo', F(700, 32, '#7C3AED'), 'start'); T(svg, x, 360, con.length + ' mezclas', F(500, 26, TENUE), 'start');
        T(svg, x, 430, Math.round(mc) + ' kg de agua', FD(60, '#7C3AED'), 'start');
        T(svg, x, 500, 'en promedio, por m³', F(500, 26, TENUE), 'start');
      }
      if (p >= 2) rotulo(svg, e.X(33), e.m.t + 40, 'correlación ' + coma(corr(ADAG.map(q => q[0]), ADAG.map(q => q[1])).toFixed(2)), F(700, 30, UDLA), 'end');
    });
  },

  /* Solución 5: lo que el modelo le da al aditivo y lo que le da al agua, mezcla por mezcla */
  sol5(slide) {
    const svg = lienzo(slide.querySelector('#s5Host'), 900, 480), A = DS.abejas.aditivo, W = DS.abejas.agua;
    const e = ejes(svg, { W: 900, H: 480, m: { l: 100, r: 30, t: 50, b: 84 }, x0: -8, x1: 10, y0: -8, y1: 10, xticks: [-5, 0, 5, 10], yticks: [-5, 0, 5, 10], yfmt: v => (v > 0 ? '+' : '') + coma(v), xfmt: v => (v > 0 ? '+' : '') + coma(v), xlabel: 'Shapley del aditivo (MPa)', ylabel: 'Shapley del agua (MPa)' });
    S('line', { x1: e.X(0), x2: e.X(0), y1: e.m.t, y2: e.m.t + e.ih, stroke: TINTA, 'stroke-width': 2 }, svg);
    S('line', { x1: e.m.l, x2: e.m.l + e.iw, y1: e.Y(0), y2: e.Y(0), stroke: TINTA, 'stroke-width': 2 }, svg);
    const g = dentro(svg, e);
    A.forEach((q, i) => S('circle', { cx: e.X(q[0]), cy: e.Y(W[i][0]), r: 7, fill: tono(q[1]), 'fill-opacity': .75 }, g));
    rotulo(svg, e.X(9.5), e.Y(9.5) + 10, 'correlación ' + coma(corr(A.map(q => q[0]), W.map(q => q[0])).toFixed(2)), F(700, 28, UDLA), 'end');
    rotulo(svg, e.X(9.5), e.Y(-6.5), 'color: más aditivo, más rojo', F(600, 24, TENUE), 'end');
  },

  /* Ejercicio 6: cómo se ve el tablero */
  tablero(slide) {
    const svg = lienzo(slide.querySelector('#tbHost'), 1000, 640), R = DS.fuerte;
    ventana(svg, 0, 0, 1000, 640, 'Tablero de la mezcla · gradio.live', 'web', []);
    DS.cols.forEach((c, i) => {
      const y = 96 + i * 66, [a, b] = RANGO[c], u = (R.x[c] - a) / (b - a);
      T(svg, 30, y, c, F(700, 24), 'start'); T(svg, 400, y, fmm(R.x[c], R.x[c] % 1 ? 1 : 0), FM(600, 22, TENUE), 'end');
      S('line', { x1: 30, x2: 400, y1: y + 22, y2: y + 22, stroke: '#E2D9DC', 'stroke-width': 8, 'stroke-linecap': 'round' }, svg);
      S('line', { x1: 30, x2: 30 + u * 370, y1: y + 22, y2: y + 22, stroke: '#F97316', 'stroke-width': 8, 'stroke-linecap': 'round' }, svg);
      S('circle', { cx: 30 + u * 370, cy: y + 22, r: 12, fill: '#fff', stroke: '#F97316', 'stroke-width': 4 }, svg);
    });
    S('rect', { x: 450, y: 66, width: 520, height: 110, rx: 12, fill: '#FBF7F8', stroke: '#E2D9DC', 'stroke-width': 2 }, svg);
    T(svg, 470, 98, 'Resistencia predicha', F(600, 22, TENUE), 'start');
    T(svg, 470, 156, coma(R.pred) + ' MPa', FD(56, UDLA), 'start');
    T(svg, 450, 222, 'Por qué', F(600, 22, TENUE), 'start');
    const filas = DS.cols.slice().sort((a, b) => Math.abs(R.shap[b]) - Math.abs(R.shap[a])).map(c => [c, R.shap[c]]);
    const tramos = []; let pos = R.pred;
    filas.forEach(([c, v]) => { tramos.push([c, v, pos - v, pos]); pos -= v; });
    const xs = tramos.flatMap(t => [t[2], t[3]]), lo = Math.min(...xs), hi = Math.max(...xs), X = v => 600 + (v - lo) / (hi - lo) * 340;
    tramos.forEach(([c, v, a, b], i) => {
      const y = 236 + i * 46;
      T(svg, 586, y + 27, c, F(600, 21), 'end');
      S('rect', { x: X(Math.min(a, b)), y: y + 8, width: Math.max(3, Math.abs(X(b) - X(a))), height: 30, rx: 3, fill: v > 0 ? ROJO_A : AZUL }, svg);
    });
    S('line', { x1: X(R.base), x2: X(R.base), y1: 230, y2: 610, stroke: TENUE, 'stroke-width': 2, 'stroke-dasharray': '6 6' }, svg);
    T(svg, X(R.base), 628, 'promedio ' + coma(R.base), FM(600, 18, TENUE), 'middle');
    svg.setAttribute('width', 780); svg.setAttribute('height', 499);
  },
});
