// Public portfolio copy. Keep each id unique and URL-friendly.
const profile = {
 name:"Zehuan Yu",
 interests:"Data Science · Applied Mathematics · Engineering Analytics",
 intro:[
 "I have always been curious about how physical systems work and how mathematics can help explain them.",
 "My academic background spans applied physics, mathematics and data science. I earned my Master of Science in Engineering in Data Science from Johns Hopkins University.",
 "I enjoy working on problems where mathematical models, real-world data and engineering constraints come together. My interests include energy systems, optimization, predictive modeling and decision-making under uncertainty."
 ]
};

const experience = [
{
 id:"optimal", name:"Optimal, Inc.", role:"Staffing Operations Analyst",
 place:"Plymouth, Michigan", date:"December 2026 – Present",
 description:"I develop Excel reporting tools and reconcile recruiting activity across multiple sources to improve visibility into team performance and outstanding assignments. My work supports daily and weekly management reviews and helps identify requisitions requiring follow-up.",
 highlights:[["1,625","recruiting assignments"],["6,000+","historical candidate screenings"],["5","Excel dashboards"]],
 tools:"Excel · Recruiter Pro · Power Query (in development)",
 title:"From Fragmented Reports to Reliable Operational Data",
 question:"How can overlooked assignments be identified when reporting sources are inconsistent?",
 sections:[
 ["Two views of the same assignment","Recruiters manually completed individual weekly spreadsheets and also recorded activity in Recruiter Pro. Report layouts varied. Management needed a consistent view of progress, especially for assigned requisitions with no recorded submissions or recent activity."],
 ["When silence has several meanings","An open order with no submissions could have been inactive, entered twice or updated in only one source. A different assigned date could also change which orders appeared overdue. I needed to distinguish gaps in recording from assignments that needed follow-up."],
 ["Tracing an order across reports","I consolidated historical reports, standardized individual and team templates, checked entries against Recruiter Pro and investigated potential duplicates. For outstanding requisitions I followed up with recruiters and escalated unresolved questions to management. I’m developing Power Query workflows for repeatable preparation.", "flow"],
 ["Which orders need review?","Run the comparison below. Each field disagreement matters, but the follow-up list needs only one entry per affected order. Real records can lack consistent internal IDs, so matching may also require the role, assignment date and recruiter, followed by manual verification.", "orders","follow","aging"],
 ["What changed in management reviews","I standardized reporting for three recruiters and developed five Excel dashboards used in daily and weekly management reviews. The reports cover 1,625 assignments and 6,000+ historical screenings. These counts describe different activities and cannot establish a conversion rate. Separately, I reviewed 156 applications for technical roles and shortlisted 17 for further evaluation."],
 ["Define the record first","Before calculating a performance metric, I ask what creates a row, who updates it and which date starts the clock. Otherwise a change in recording practice can look like a change in recruiting performance."]
 ]
},
{
 id:"fosun", name:"Fosun", role:"Business Operations Analyst Intern",
 department:"Health Industry Committee – Strategic Ecosystem Empowerment Department",
 place:"Shanghai, China", date:"April 2024 – June 2024",
 description:"I designed quarterly reporting templates for healthcare subsidiaries, validated submissions and consolidated results for management reviews. I tracked sales daily during the May 15 and June 18 campaigns.",
 highlights:[["15","healthcare brands"],["7","brands monitored daily"],["2","major promotional campaigns"]],
 tools:"Excel · PowerPoint · Business Performance Analysis",
 title:"Evaluating Performance Across Healthcare Brands",
 question:"How can business performance be compared consistently across multiple healthcare brands?",
 sections:[
 ["Independent reporting across subsidiaries","Each subsidiary reported its own results. Quarterly reviews needed a consolidated picture across 15 healthcare brands, while promotional campaigns required daily updates on a smaller group of seven."],
 ["Making the comparisons fair","Access between business units was restricted. I collected reports individually, so each submission needed enough context to align its sales period, channel and target with the other brands. A partial day compared with a full day could easily suggest a slowdown."],
 ["One template, two time scales","I designed quarterly Excel templates, distributed them to subsidiaries and checked inconsistent entries with each reporting team before combining their submissions. I compared online and offline sales, calculated year-over-year changes and checked attainment against targets. For the May 15 and June 18 campaigns I compared daily progress across brands and used the completed period for post-campaign evaluation."],
 ["Growth and target attainment answer different questions","In the synthetic example, Brand B reached 98% of target while sales grew 22.5% year over year. Brand E reached 105% despite a 4.5% decline. I would ask how ambitious each target was relative to last year before judging performance. For a persistent shortfall, I would check reporting cutoffs first, then look for a gap concentrated in one sales channel.", "brands","campaign"],
 ["Preparing the review","I prepared management reporting materials for quarterly business reviews and campaign evaluations and participated in review meetings. Comparing the daily path with the final total helped frame questions about when a gap appeared and whether it persisted."],
 ["Agree on definitions early","A shared template helps when everyone interprets the fields consistently. Direct communication with the reporting teams was essential for understanding what each total included."]
 ]
},
{
 id:"rednote", name:"Xiaohongshu (Rednote)", role:"Education Industry Operations Intern",
 place:"Shanghai, China", date:"May 2023 – August 2023",
 description:"I analyzed advertising and search behavior, produced recurring industry reports and supported two sales representatives. I proposed creative recommendations for internal review before they reached sales and clients.",
 highlights:[["55.4 million","impressions"],["7.3 million","clicks"],["414,000","engagements"]],
 tools:"Excel · Internal BI Platforms · Advertising Analytics",
 title:"Understanding Advertising Performance and Consumer Behavior",
 question:"How can advertising data guide creative and campaign recommendations?",
 sections:[
 ["An education technology campaign","I led the analysis of an education technology campaign with mentor review and approval. Historical advertising totals covered 55.4 million impressions, 7.3 million clicks and 414,000 engagements. The sales team needed to understand which creative formats attracted attention and how that interest related to the audience’s education goals."],
 ["Separating attention from intent","A viewer can interact with a post without visiting the advertiser’s page. I investigated unexpected performance changes by comparing channels and formats, then reviewed high-performing commercial posts for clues about the topics that interested viewers."],
 ["Connecting campaign and search data","I extracted advertising data from internal BI platforms and calculated campaign metrics in Excel. I compared creative formats and channels alongside audience interests and search behavior. I developed recommendations for internal review before sharing with sales and clients.","flow"],
 ["Which action matters?","Historical observations showed 13.55% CTR for video and 7.81% for images. The gap was 5.74 percentage points, approximately 73.5% relative to image CTR. Differences in audience, placement, budget and targeting could contribute. This was an observational comparison, so it cannot establish causation.<br><br>The fictional example below separates visits from interactions. Video attracts more clicks per impression, while images generate more interactions per impression. A click and an interaction measure different actions, so the preferred format depends on the campaign objective.","ads"],
 ["Knowledge sharing","I prepared recurring industry reports and supported sales and client presentations. My internal data extraction documentation on search trends, penetration metrics and keyword analysis received 100+ views. I also trained two newly hired full-time employees."],
 ["Start with the campaign objective","I would first clarify whether the client wants traffic or engagement. That choice determines which metric to emphasize and which creative ideas deserve further review with comparable audiences."]
 ]
}
];

const projects = [
{
 id:"gridflex", name:"GridFlex", role:"Energy Analytics & Battery Storage Optimization",
 question:"Can battery storage economically defer transformer upgrades?",
 description:"I used 51,894,720 electricity measurements at 15-minute intervals from 370 original customers, including 335 forecasting customers. I scaled customer demand to a hypothetical transformer and modeled scenario-based growth over a 10-year planning horizon.",
 highlights:[["44.16%","Lower day-ahead forecasting MAE"],["2 years","Modeled transformer upgrade deferral"],["$18.83M","Break-even infrastructure upgrade cost for REF"]],
 forecast:"The forecasting model reduced average error by 44.16% but missed all 65 extreme-demand intervals above the historical P99 threshold. This motivated a closer examination of operational risk and capacity planning.",
 methods:"I compared forecasts with a seasonal naive baseline, optimized battery sizing with linear programming and evaluated 2,000 simulated growth trajectories and 48,000 paired economic outcomes. I used 100 Excel reconciliation checks.",
 insight:"Under the reference assumptions, optimized battery storage deferred the modeled upgrade from Year 4 to Year 6, but increased present costs by approximately $675,000.",
 scope:"The $18.83 million break-even threshold applies to the continuous reference battery design (REF). Infrastructure costs are illustrative and economic outcomes are simulated.",
 external:"https://zehuanyu.github.io/GridFlex/dashboard/", repo:"https://github.com/zehuanyu/GridFlex"
},
{
 id:"f1tenth", name:"F1TENTH Autonomous Racing", role:"LiDAR-based Motion Planning and Vehicle Control",
 repo:"https://github.com/zehuanyu/F1tenth-Race-Planner",
 preview:"track",
 description:"I developed a LiDAR-based autonomous racing planner in Python and ROS 2, combining obstacle avoidance, curvature-based speed control and predictive braking.",
 summary:"Across 10 parameter configurations on the simulated Spielberg circuit, the fastest recorded lap was 61.21 seconds versus a 66.38-second baseline, a 7.79% reduction. Each configuration ran for one lap.",
 question:"How should a simulated race car balance speed with the space it can see ahead?",
 sections:[
 ["Finding a drivable line","A LiDAR scan describes the space around the vehicle right now. The controller needs to translate that scan into steering and speed commands that leave room for the next turn. I explored how changes to planning and control affected lap time."],
 ["Getting comparable runs","I worked in a ROS 2 simulation environment. Ubuntu and software compatibility issues complicated setup. A consistent environment mattered because the planner depends on receiving scans and sending commands through the simulator’s interfaces."],
 ["From range readings to a path","Wall following uses distance from a boundary to correct steering. Follow-the-gap navigation instead searches for an open sector in the scan. I developed a local planner that uses LiDAR clearance to choose a steering direction. Tighter curvature calls for lower speed. At a given deceleration, braking distance grows with the square of speed, so the car must start slowing earlier when approaching a bend at higher speed.","track"],
 ["Braking before the bend","Curvature-based speed control lowers the desired speed on tighter sections. Predictive braking looks ahead so deceleration can begin before steering demand peaks. I evaluated changes to the planning horizon, steering response, clearance and speed limits in simulation."],
 ["Spielberg lap comparison","Select a configuration to compare its recorded time with the baseline. A negative difference means a faster lap. The speed and acceleration settings produced the shortest recorded time in this set.","laps"],
 ["What one lap can tell us","Each configuration has one recorded lap. These times cannot establish statistical significance or guarantee performance on other tracks. I would repeat runs and compare clearance and completion rates alongside speed before choosing settings for a physical car."]
 ]
},
{
 id:"physics", name:"Experimental Physics & Quantitative Data Analysis", role:"Physical Modeling and Parameter Estimation",
 repo:"https://github.com/zehuanyu/Experimental-Physics-Data-Analysis",
 preview:"hall",
 description:"I used regression analysis and nonlinear least-squares fitting in Excel Solver to connect Hall effect measurements with charge carrier behavior, estimate the germanium band gap and examine superconducting transitions.",
 question:"How can electrical measurements reveal material properties that are difficult to observe directly?",
 sections:[
 ["Inferring a material property","In the Hall effect experiment, a magnetic field deflects moving charge carriers. A transverse voltage develops across the sample. I studied how the slope of voltage against field relates to the material’s Hall coefficient."],
 ["What changes with temperature?","In germanium, thermal excitation affects the number of mobile carriers. In the high-temperature superconductivity experiment, the key feature is the transition toward zero resistance as the sample cools. These behaviors call for different ways of interpreting a temperature sweep."],
 ["Choosing a fitting model","For fixed current I and sample thickness d, the ideal Hall relation is V<sub>H</sub> = R<sub>H</sub> I B / d, where B is magnetic field and R<sub>H</sub> is the Hall coefficient. A linear fit can include an intercept to account for voltage offset.","hall"],
 ["Estimating the germanium band gap","In an intrinsic regime with an approximately constant prefactor, σ(T) ≈ A exp[−E<sub>g</sub> / (2k<sub>B</sub>T)]. Temperature T is in kelvin. Plotting ln(σ/σ₀) against 1/T gives an approximate slope of −E<sub>g</sub> / (2k<sub>B</sub>), with σ₀ a fixed reference conductivity. I used Excel Solver for nonlinear least-squares fitting by minimizing the sum of squared residuals."],
 ["Reading the fitted parameters","The Hall slope multiplied by d/I gives the Hall coefficient. For germanium, multiplying the inverse-temperature slope by −2k<sub>B</sub> gives a band gap estimate. For the superconducting sample, the onset and width of the resistance drop describe the transition. These are interpretations of the models, with no measured values reproduced here."],
 ["Why the fitting interval matters","Uncertainty in sample thickness directly affects the Hall coefficient. Temperature lag can shift the apparent superconducting transition. Outside the intrinsic regime, the simple conductivity model can break down. A logarithm also changes how errors are weighted. I would examine residuals across the fitting interval and check how sensitive the inferred parameter is to the selected range."]
 ]
},
{
 id:"used-car", name:"Used Car Depreciation & Price Prediction", role:"Regression and Model Evaluation",
 repo:"https://github.com/zehuanyu/Used-Car-Depreciation",
 preview:"errors",
 description:"I cleaned vehicle data, engineered age and mileage features and used LightGBM regression to model prices. I explored depreciation patterns in Streamlit and evaluated prediction errors.",
 summary:"Historical evaluation · MAE ≈ $1,700 · RMSE ≈ $2,500 · R² ≈ 0.97",
 question:"How well can vehicle age and mileage explain variation in used car prices?",
 sections:[
 ["Estimating price for an individual vehicle","Two cars of the same age can have very different mileage. I wanted to estimate price using both signals while allowing their relationship with depreciation to vary."],
 ["Separating age from use","Age captures time since the model year. Mileage reflects accumulated use. They often rise together, so a simple average price by age can conceal differences between lightly and heavily used vehicles."],
 ["Preparing the predictors","I cleaned the vehicle data and engineered features including vehicle age. Mileage and age need consistent units and a common reference year for the comparison to be meaningful."],
 ["Fitting and exploring the model","I used LightGBM regression to capture nonlinear relationships and compared predictions with a benchmark. I examined prediction errors and used Streamlit to visualize how estimated prices varied with vehicle characteristics."],
 ["Historical project evaluation","The historical evaluation reported MAE of approximately $1,700, RMSE of approximately $2,500 and R² of approximately 0.97. MAE gives the average absolute miss in dollars. RMSE gives greater weight to large misses. The exercise below uses separate fictional prices.","prices"],
 ["Checking where errors concentrate","A high overall R² can coexist with costly errors for individual vehicles. I would compare residuals across age, mileage and price groups and recheck performance on recent listings before using the model in a different market."]
 ]
}
];

const additional = [
 ["YOLOv8 Traffic Sign Detection","https://github.com/zehuanyu/YOLOv8-Traffic-Sign-Detection","Comparing lightweight object detection architectures and model efficiency."],
 ["HIV Dynamics Simulation","https://github.com/zehuanyu/HIV-Dynamics-Biostatistics-Simulation","Mathematical simulation of biological dynamics using differential equations."],
 ["Spotify Music Trend Analysis","https://github.com/zehuanyu/Spotify-Year-End-Music-Trend-Analyzer","Music trends explored with Python, SQLite, SQL queries and Spotify API data."],
 ["C++ Programming Portfolio","https://github.com/zehuanyu/Intro-to-Programming-Cpp-Projects","Programming fundamentals, object-oriented design and simulation."]
];
const education = [
 ["Johns Hopkins University","Master of Science in Engineering in Data Science","Nonlinear Optimization, Applied Statistics, Data Mining, Machine Learning, Computation for Engineers, Computer Vision"],
 ["University of Michigan, Ann Arbor","Bachelor of Science in Mathematics · Mathematical Sciences Track","Numerical Methods, Differential Equations, Probability, Linear Algebra, Theoretical Physics, Modern Physics Laboratory"],
 ["Rensselaer Polytechnic Institute","Undergraduate Coursework in Applied Physics · Dean’s Honor List","Physics I and II, Quantum Physics, Differential Equations, Computer Science"]
];
const skills = {
 Programming:"Python, SQL, C++, R",
 "Data Science":"Pandas, NumPy, SciPy, scikit-learn, LightGBM",
 "Quantitative Methods":"Mathematical Optimization, Linear Programming, Monte Carlo Simulation, Regression, Statistical Analysis, Numerical Methods",
 Engineering:"ROS 2, LiDAR, Simulation, Energy Systems Modeling",
 "Business Analytics":"Excel, Excel Solver, Power Query, KPI Reporting, Data Validation",
 Tools:"Git, GitHub, VS Code, Linux, Streamlit"
};

const data = {
 vehicles:[["A",15000,14200],["B",24000,25200],["C",38000,33000]],
 follow:[[10021,"Reconciled",4,2,"No action needed"],[10022,"Reporting discrepancy",3,1,"Confirm submission with recruiter"],[10023,"Pending follow-up",1,1,"Verify assignment date"],[10024,"No submission",2,0,"Check activity and add missing report entry"]],
 weekly:[[10021,"Dec 1",2,"Submitted"],[10022,"Dec 2",0,"Open"],[10023,"Dec 3",1,"Submitted"]],
 system:[[10021,"Dec 1",2,"Submitted"],[10022,"Dec 2",1,"Submitted"],[10023,"Dec 4",1,"Submitted"],[10024,"Dec 3",0,"Open"]],
 aging:{"Under 24 hours":18,"24–48 hours":12,"48–72 hours":7,"Over 72 hours":5},
 // actual, target, prior sales in fictional units
 brands:[[1120,1000,1000],[980,1000,800],[850,1000,900],[760,1000,750],[1050,1000,1100]],
 campaign:[400,800,1250,1650,2110,2640,3160,3620,4170,4760],
 // impressions, clicks, interactions
 ads:[["Video",50000,6000,1500],["Image",40000,2800,2000]],
 laps:{"Higher speed and acceleration":61.21,"Shorter planning horizon":65.33,"Smoother steering":65.47,"Baseline":66.38,"Sharper steering":66.49,"Lower clearance":66.57,"Longer planning horizon":67.87,"ML tuner disabled":68.01,"Higher clearance":68.34,"Conservative speed":69.47},
 peak:8.1997, growth:[3,5,7], capacity:9.5,
 flows:{optimal:"Recruiter Reports + Recruiting System → Standardization → Record Matching → Validation → Follow-up → Management Dashboard",rednote:"Data Collection → Campaign Analysis → Consumer Insights → Recommendations → Internal Review → Client Approval"}
};
