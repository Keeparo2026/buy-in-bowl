/* ============================================================
   SEASON 2026 — "The Buy-In Bowl II"
   Live. Weekly job: add an entry to weeks[].
   ============================================================ */

window.SEASONS = window.SEASONS || {};
window.SEASONS[2026] = {
  year: 2026,
  title: "The Buy-In Bowl II",
  status: "live", // "live" | "complete"
  buyIn: 250,  // per manager, in $
  logo: "media/season-2026.jpg",

  // Set at the end of the season
  champion: null,      // { team: "", manager: "", record: "", note: "" }
  runnerUp: null,      // { team: "", manager: "" }
  lastPlace: null,     // { team: "", manager: "", punishment: "" }
  pointsLeader: null,  // { team: "", manager: "", points: 0 } — most points, regular season

  recap: "", // one or two sentences, written at the end

  draft: {
    date: "Aug 22, 2026",
    location: "Online — 12:00 PST / 15:00 EST / 21:00 Germany / 22:00 Djibouti",
    notes: "Year one of the keeper rule, so still a clean-slate draft.",
    highlights: []
  },
  /* Draft board: order = round 1 slots 1-10 (snake draft), picks = one line per team, rounds 1-15,
     each pick ["Player", "POS NFL"]; ["", ""] marks a missed pick */
  /* Rosters today, for the draft board's play button (Yahoo, Dec 2, after week 12) */
  rosterNow: {
    asOf: "after week 12",
    teams: {
      gin: [["Caleb Williams", "QB CHI"], ["Jahmyr Gibbs", "RB DET"], ["Josh Jacobs", "RB GB"], ["Jameson Williams", "WR DET"], ["Josh Cameron", "WR JAX"], ["Hunter Henry", "TE NE"], ["Chuba Hubbard", "RB CAR"], ["Denzel Boston", "WR CLE"], ["Garrett Wilson", "WR NYJ"], ["Jordan Mason", "RB MIN"], ["Colston Loveland", "TE CHI"], ["Parker Washington", "WR JAX"], ["Joe Milton", "QB PHI"], ["Lamar Jackson", "QB BAL"], ["Ka'imi Fairbairn", "K HOU"], ["Vikings", "DEF MIN"]],
      hutmess: [["Jordan Love", "QB GB"], ["Chase Brown", "RB CIN"], ["Tony Pollard", "RB TEN"], ["George Pickens", "WR DAL"], ["Jaxon Smith-Njigba", "WR SEA"], ["Isaiah Likely", "TE NYG"], ["Jaylen Warren", "RB PIT"], ["Cam Ward", "QB TEN"], ["Malik Washington", "WR MIA"], ["Devin Singletary", "RB NYG"], ["Courtland Sutton", "WR DEN"], ["Davante Adams", "WR LAR"], ["Cam Little", "K JAX"], ["Harrison Butker", "K KC"], ["49ers", "DEF SF"]],
      isaac: [["Jared Goff", "QB DET"], ["Cam Skattebo", "RB NYG"], ["Bijan Robinson", "RB ATL"], ["Deebo Samuel Sr.", "WR SF"], ["DeMario Douglas", "WR NE"], ["Brock Bowers", "TE LV"], ["Rhamondre Stevenson", "RB NE"], ["DK Metcalf", "WR PIT"], ["Travis Kelce", "TE KC"], ["Samaje Perine", "RB CIN"], ["Mike Gesicki", "TE CIN"], ["Keenan Allen", "WR SF"], ["Kirk Cousins", "QB MIN"], ["Drew Stevens", "K WAS"], ["Bills", "DEF BUF"]],
      dinner: [["Sam Darnold", "QB SEA"], ["D'Andre Swift", "RB CHI"], ["Kenneth Walker III", "RB KC"], ["Ja'Marr Chase", "WR CIN"], ["Drake London", "WR ATL"], ["Kyle Pitts Sr.", "TE ATL"], ["Jacory Croskey-Merritt", "RB WAS"], ["Quinshon Judkins", "RB CLE"], ["Brenton Strange", "TE JAX"], ["Breece Hall", "RB NYJ"], ["Brock Purdy", "QB SF"], ["Stefon Diggs", "WR WAS"], ["Carnell Tate", "WR TEN"], ["Drake Maye", "QB NE"], ["Evan McPherson", "K CIN"], ["Texans", "DEF HOU"]],
      julius: [["Dak Prescott", "QB DAL"], ["Kyren Williams", "RB LAR"], ["Bucky Irving", "RB TB"], ["Matthew Golden", "WR GB"], ["Mike Evans", "WR SF"], ["Sam LaPorta", "TE DET"], ["Omarion Hampton", "RB LAC"], ["Rome Odunze", "WR CHI"], ["Emmett Johnson", "RB KC"], ["Khalil Shakir", "WR BUF"], ["Dalton Kincaid", "TE BUF"], ["Jakobi Meyers", "WR JAX"], ["Tyler Shough", "QB NO"], ["De'Von Achane", "RB MIA"], ["Jake Bates", "K DET"], ["Eagles", "DEF PHI"]],
      tush: [["Patrick Mahomes", "QB KC"], ["Christian McCaffrey", "RB SF"], ["David Montgomery", "RB HOU"], ["DJ Moore", "WR BUF"], ["Luther Burden III", "WR CHI"], ["George Kittle", "TE SF"], ["Blake Corum", "RB LAR"], ["Derrick Henry", "RB BAL"], ["Bryce Young", "QB CAR"], ["KC Concepcion Jr.", "WR CLE"], ["Emeka Egbuka", "WR TB"], ["Kyle Monangai", "RB CHI"], ["Konata Mumpfield", "WR LAR"], ["Puka Nacua", "WR LAR"], ["Tyler Bass", "K BUF"], ["Jaguars", "DEF JAX"]],
      ceedee: [["Jayden Daniels", "QB WAS"], ["Jonah Coleman", "RB DEN"], ["Chris Rodriguez Jr.", "RB JAX"], ["Malik Nabers", "WR NYG"], ["DeVonta Smith", "WR PHI"], ["Trey McBride", "TE ARI"], ["Tyler Allgeier", "RB ARI"], ["Bhayshul Tuten", "RB JAX"], ["Ladd McConkey", "WR LAC"], ["Jordyn Tyson", "WR NO"], ["Rashee Rice", "WR KC"], ["Jaylen Waddle", "WR DEN"], ["Dalton Schultz", "TE HOU"], ["Brandon Aubrey", "K DAL"], ["Broncos", "DEF DEN"]],
      johannes: [["Trevor Lawrence", "QB JAX"], ["Ollie Gordon II", "RB MIA"], ["Zach Charbonnet", "RB SEA"], ["CeeDee Lamb", "WR DAL"], ["Amon-Ra St. Brown", "WR DET"], ["Harold Fannin Jr.", "TE CLE"], ["Nico Collins", "WR HOU"], ["C.J. Stroud", "QB HOU"], ["Saquon Barkley", "RB PHI"], ["Ashton Jeanty", "RB LV"], ["Justice Hill", "RB BAL"], ["Brandon Aiyuk", "WR WAS"], ["Jeremiyah Love", "RB ARI"], ["Jason Myers", "K SEA"], ["Buccaneers", "DEF TB"], ["Seahawks", "DEF SEA"]],
      twerk: [["Josh Allen", "QB BUF"], ["Javonte Williams", "RB DAL"], ["Travis Etienne Jr.", "RB NO"], ["Justin Jefferson", "WR MIN"], ["Christian Watson", "WR GB"], ["T.J. Hockenson", "TE MIN"], ["Tetairoa McMillan", "WR CAR"], ["Tyler Warren", "TE IND"], ["Aaron Jones Sr.", "RB MIN"], ["Jalen Coker", "WR CAR"], ["Jadarian Price", "RB SEA"], ["Jake Elliott", "K PHI"], ["Spencer Shrader", "K IND"], ["Rams", "DEF LAR"], ["Bengals", "DEF CIN"]],
      nathan: [["Joe Burrow", "QB CIN"], ["James Cook III", "RB BUF"], ["Rico Dowdle", "RB PIT"], ["Josh Downs", "WR KC"], ["Chris Olave", "WR NO"], ["Tucker Kraft", "TE GB"], ["Tee Higgins", "WR CIN"], ["Michael Mayer", "TE LV"], ["Jonathan Taylor", "RB IND"], ["Zay Flowers", "WR BAL"], ["Kenny Gainwell", "RB TB"], ["Kaelon Black", "RB SF"], ["Corey Kiner", "RB NE"], ["TreVeyon Henderson", "RB NE"], ["Eddy Pineiro", "K SF"], ["Giants", "DEF NYG"]]
    }
  }, // end rosterNow

  draftBoard: {
    order: ["gin", "hutmess", "isaac", "dinner", "julius", "tush", "ceedee", "johannes", "twerk", "nathan"],
    picks: {
      gin: [["Jahmyr Gibbs", "RB DET"], ["A.J. Brown", "WR NE"], ["Omarion Hampton", "RB LAC"], ["Lamar Jackson", "QB BAL"], ["Colston Loveland", "TE CHI"], ["Garrett Wilson", "WR NYJ"], ["Jameson Williams", "WR DET"], ["Rico Dowdle", "RB PIT"], ["Parker Washington", "WR JAX"], ["Chuba Hubbard", "RB CAR"], ["Caleb Williams", "QB CHI"], ["Harrison Mevis", "K LAR"], ["Chargers", "DEF LAC"], ["Wan'Dale Robinson", "WR TEN"], ["Rachaad White", "RB WAS"]],
      hutmess: [["Jaxon Smith-Njigba", "WR SEA"], ["Chase Brown", "RB CIN"], ["George Pickens", "WR DAL"], ["Jadarian Price", "RB SEA"], ["Fernando Mendoza", "QB LV"], ["Davante Adams", "WR LAR"], ["Jaylen Warren", "RB PIT"], ["Tony Pollard", "RB TEN"], ["Isaiah Likely", "TE NYG"], ["Courtland Sutton", "WR DEN"], ["Jake Ferguson", "TE DAL"], ["Matthew Stafford", "QB LAR"], ["Cam Little", "K JAX"], ["Eagles", "DEF PHI"], ["Harrison Butker", "K KC"]],
      isaac: [["Bijan Robinson", "RB ATL"], ["Brock Bowers", "TE LV"], ["Xavier Gipson", "WR PHI"], ["Dylan Laube", "RB LV"], ["Cam Skattebo", "RB NYG"], ["Jayden Daniels", "QB WAS"], ["Marvin Harrison Jr.", "WR ARI"], ["Rhamondre Stevenson", "RB NE"], ["DK Metcalf", "WR PIT"], ["Travis Kelce", "TE KC"], ["Ka'imi Fairbairn", "K HOU"], ["Seahawks", "DEF SEA"], ["Quentin Johnston", "WR LAC"], ["Jared Goff", "QB DET"], ["Keenan Allen", "WR IND"]],
      dinner: [["Ja'Marr Chase", "WR CIN"], ["Kenneth Walker III", "RB KC"], ["Drake London", "WR ATL"], ["Breece Hall", "RB NYJ"], ["D'Andre Swift", "RB CHI"], ["Drake Maye", "QB NE"], ["Quinshon Judkins", "RB CLE"], ["Kyle Pitts Sr.", "TE ATL"], ["Carnell Tate", "WR TEN"], ["Chris Godwin Jr.", "WR TB"], ["Stefon Diggs", "WR WAS"], ["Cameron Dicker", "K LAC"], ["Broncos", "DEF DEN"], ["Tank Bigsby", "RB PHI"], ["Brock Purdy", "QB SF"]],
      julius: [["Puka Nacua", "WR LAR"], ["De'Von Achane", "RB MIA"], ["Nico Collins", "WR HOU"], ["Josh Jacobs", "RB GB"], ["DeVonta Smith", "WR PHI"], ["Rome Odunze", "WR CHI"], ["Jalen Hurts", "QB PHI"], ["Harold Fannin Jr.", "TE CLE"], ["Jonathon Brooks", "RB CAR"], ["Blake Corum", "RB LAR"], ["Josh Downs", "WR IND"], ["Matthew Golden", "WR GB"], ["Keaton Mitchell", "RB LAC"], ["Ravens", "DEF BAL"], ["Tyler Loop", "K BAL"]],
      tush: [["Christian McCaffrey", "RB SF"], ["Derrick Henry", "RB BAL"], ["Kyren Williams", "RB LAR"], ["Emeka Egbuka", "WR TB"], ["Luther Burden III", "WR CHI"], ["Ladd McConkey", "WR LAC"], ["DJ Moore", "WR BUF"], ["Sam LaPorta", "TE DET"], ["Dak Prescott", "QB DAL"], ["George Kittle", "TE SF"], ["RJ Harvey", "RB DEN"], ["Alec Pierce", "WR IND"], ["Texans", "DEF HOU"], ["Makai Lemon", "WR PHI"], ["Chase McLaughlin", "K TB"]],
      ceedee: [["Amon-Ra St. Brown", "WR DET"], ["Saquon Barkley", "RB PHI"], ["Trey McBride", "TE ARI"], ["Malik Nabers", "WR NYG"], ["David Montgomery", "RB HOU"], ["Jaylen Waddle", "WR DEN"], ["Mike Evans", "WR SF"], ["Brandon Aubrey", "K DAL"], ["Jacory Croskey-Merritt", "RB WAS"], ["Justin Herbert", "QB LAC"], ["De'Zhaun Stribling", "WR SF"], ["Trevor Lawrence", "QB JAX"], ["Chris Rodriguez Jr.", "RB JAX"], ["Cyrus Allen", "WR KC"], ["Patriots", "DEF NE"]],
      johannes: [["CeeDee Lamb", "WR DAL"], ["Ashton Jeanty", "RB LV"], ["Jeremiyah Love", "RB ARI"], ["Rashee Rice", "WR KC"], ["Bucky Irving", "RB TB"], ["Terry McLaurin", "WR WAS"], ["Bhayshul Tuten", "RB JAX"], ["Brian Thomas Jr.", "WR JAX"], ["Dalton Kincaid", "TE BUF"], ["Jaxson Dart", "QB NYG"], ["Kyle Monangai", "RB CHI"], ["Kenny Gainwell", "RB TB"], ["Tyler Allgeier", "RB ARI"], ["Jake Bates", "K DET"], ["Titans", "DEF TEN"]],
      twerk: [["Josh Allen", "QB BUF"], ["Justin Jefferson", "WR MIN"], ["Javonte Williams", "RB DAL"], ["Tyler Warren", "TE IND"], ["Travis Etienne Jr.", "RB NO"], ["Tetairoa McMillan", "WR CAR"], ["Christian Watson", "WR GB"], ["Rams", "DEF LAR"], ["J.K. Dobbins", "RB DEN"], ["Jason Myers", "K SEA"], ["Aaron Jones Sr.", "RB MIN"], ["Michael Pittman Jr.", "WR PIT"], ["Mark Andrews", "TE BAL"], ["Bo Nix", "QB DEN"], ["Khalil Shakir", "WR BUF"]],
      nathan: [["Jonathan Taylor", "RB IND"], ["James Cook III", "RB BUF"], ["Chris Olave", "WR NO"], ["Zay Flowers", "WR BAL"], ["Tucker Kraft", "TE GB"], ["Tee Higgins", "WR CIN"], ["Joe Burrow", "QB CIN"], ["TreVeyon Henderson", "RB NE"], ["Michael Wilson", "WR ARI"], ["KC Concepcion Jr.", "WR CLE"], ["Jordan Mason", "RB MIN"], ["Jordan Addison", "WR MIN"], ["Romeo Doubs", "WR NE"], ["Chris Boswell", "K PIT"], ["Jaguars", "DEF JAX"]]
    }
  },


  // What's on the line this season — keep lines short
  stakes: [
    {
      title: "Last place punishment",
      body: [
        "Pick one of three, done before keeper picks are due (end of July 2027)",
        "1 — Half marathon: registered timed race, bib shared in advance, finisher photo + medal as proof",
        "2 — Djibouti pilgrimage: fly out and visit Gin&Jukes, flights go roughly once a week",
        "3 — 12-hour bar sentence: beer cuts 30 min, shot cuts 45 min, league witness required, surprise video calls, no leaving",
        "The commissioner calls it the toilet bowl"
      ]
    }
  ],

  /* Rank after every week, for the weekly power lines.
     Each week: add one line with the team names in Yahoo's standings order.
     The "Pre" column is built automatically from last season's final standings,
     with new managers starting at the bottom. */
  totalWeeks: 17,
  rankHistory: [
    { week: 1, order: ["Twerk", "Luckyballzz7", "Handegg United", "Cee Dees TeeDees", "TUSH PUSH",
      "Take Me To Dinner First", "Rush Mode Isaac", "Julius's Juicemen", "Gin&Jukes", "HutMessXpress"] },
    { week: 2, order: ["Twerk", "TUSH PUSH", "Handegg United", "HutMessXpress", "Luckyballzz7",
      "Take Me To Dinner First", "Cee Dees TeeDees", "Gin&Jukes", "Julius's Juicemen", "Rush Mode Isaac"] },
    { week: 3, order: ["TUSH PUSH", "Take Me To Dinner First", "HutMessXpress", "Twerk", "Handegg United",
      "Gin&Jukes", "Luckyballzz7", "Rush Mode Isaac", "Cee Dees TeeDees", "Julius's Juicemen"] }
,
    { week: 4, order: ["Take Me To Dinner First", "TUSH PUSH", "Handegg United", "Luckyballzz7", "Twerk",
      "Gin&Jukes", "Rush Mode Isaac", "HutMessXpress", "Cee Dees TeeDees", "Julius's Juicemen"] },
    { week: 5, order: ["Take Me To Dinner First", "TUSH PUSH", "Twerk", "HutMessXpress", "Gin&Jukes", "Handegg United", "Luckyballzz7", "Rush Mode Isaac", "Cee Dees TeeDees", "Julius's Juicemen"] },
    { week: 6, order: ["Take Me To Dinner First", "TUSH PUSH", "Handegg United", "Luckyballzz7", "HutMessXpress", "Twerk", "Gin&Jukes", "Rush Mode Isaac", "Julius's Juicemen", "Cee Dees TeeDees"] },
    { week: 7, order: ["Take Me To Dinner First", "TUSH PUSH", "Handegg United", "Luckyballzz7", "HutMessXpress", "Twerk", "Gin&Jukes", "Rush Mode Isaac", "Julius's Juicemen", "Cee Dees TeeDees"] },
    { week: 8, order: ["Take Me To Dinner First", "TUSH PUSH", "Luckyballzz7", "HutMessXpress", "Handegg United", "Twerk", "Gin&Jukes", "Rush Mode Isaac", "Julius's Juicemen", "Cee Dees TeeDees"] },
    { week: 9, order: ["Take Me To Dinner First", "TUSH PUSH", "Handegg United", "Luckyballzz7", "HutMessXpress", "Twerk", "Rush Mode Isaac", "Gin&Jukes", "Julius's Juicemen", "Cee Dees TeeDees"] },
    { week: 10, order: ["Take Me To Dinner First", "Handegg United", "HutMessXpress", "TUSH PUSH", "Luckyballzz7", "Gin&Jukes", "Twerk", "Rush Mode Isaac", "Julius's Juicemen", "Cee Dees TeeDees"] },
    { week: 11, order: ["Take Me To Dinner First", "Handegg United", "Luckyballzz7", "HutMessXpress", "TUSH PUSH", "Gin&Jukes", "Julius's Juicemen", "Rush Mode Isaac", "Twerk", "Cee Dees TeeDees"] },
    { week: 12, order: ["Take Me To Dinner First", "Handegg United", "Luckyballzz7", "Gin&Jukes", "HutMessXpress", "TUSH PUSH", "Julius's Juicemen", "Twerk", "Rush Mode Isaac", "Cee Dees TeeDees"] },
    { week: 13, order: ["Take Me To Dinner First", "Handegg United", "Gin&Jukes", "TUSH PUSH", "Luckyballzz7", "HutMessXpress", "Twerk", "Julius's Juicemen", "Rush Mode Isaac", "Cee Dees TeeDees"] },
    { week: 14, order: ["Take Me To Dinner First", "Handegg United", "Gin&Jukes", "HutMessXpress", "Luckyballzz7", "TUSH PUSH", "Twerk", "Julius's Juicemen", "Rush Mode Isaac", "Cee Dees TeeDees"] }
  ],

  // Standings, currently after week 14
  standings: [
    { rank: 1, team: "Take Me To Dinner First", manager: "dinner", w: 11, l: 3, t: 0, pf: 1639.04 },
    { rank: 2, team: "Handegg United", manager: "johannes", w: 9, l: 5, t: 0, pf: 1495.24 },
    { rank: 3, team: "Gin&Jukes", manager: "gin", w: 8, l: 6, t: 0, pf: 1651.02 },
    { rank: 4, team: "HutMessXpress", manager: "hutmess", w: 7, l: 7, t: 0, pf: 1648.10 },
    { rank: 5, team: "Luckyballzz7", manager: "nathan", w: 7, l: 7, t: 0, pf: 1627.96 },
    { rank: 6, team: "TUSH PUSH", manager: "tush", w: 7, l: 7, t: 0, pf: 1534.80 },
    { rank: 7, team: "Twerk", manager: "twerk", w: 7, l: 7, t: 0, pf: 1526.96 },
    { rank: 8, team: "Julius's Juicemen", manager: "julius", w: 6, l: 8, t: 0, pf: 1449.58 },
    { rank: 9, team: "Rush Mode Isaac", manager: "isaac", w: 5, l: 9, t: 0, pf: 1426.44 },
    { rank: 10, team: "Cee Dees TeeDees", manager: "ceedee", w: 3, l: 11, t: 0, pf: 1392.56 }
  ],

  playoffs: {
    order: ["Quarterfinals", "Semifinals", "Final"],
    weeks: { Quarterfinals: 15, Semifinals: 16, Final: 17 },
    byes: { Quarterfinals: ["Take Me To Dinner First", "Handegg United"] },
    thirdPlaceRound: "Third place",
    // { round: "Semifinals", home: "", away: "", homeScore: 0, awayScore: 0 }
    games: []
  },

  /* Next week's pairings, shown in the home ticker until the week is played */
  upcoming: { week: 15, matchups: [
    { home: "HutMessXpress", away: "Luckyballzz7" },
    { home: "TUSH PUSH", away: "Gin&Jukes" }
  ] },

  /* Week by week. One entry per week.
     Unknown scores stay null — the site shows them as open. */
  weeks: [
    {
      week: 1,
      headline: "",
      matchups: [
        { home: "Handegg United", away: "Rush Mode Isaac", homeScore: 124.20, awayScore: 112.16 },
        { home: "Twerk", away: "Gin&Jukes", homeScore: 148.36, awayScore: 100.86 },
        { home: "Cee Dees TeeDees", away: "Julius's Juicemen", homeScore: 109.46, awayScore: 106.52 },
        { home: "Luckyballzz7", away: "Take Me To Dinner First", homeScore: 130.26, awayScore: 124.10 },
        { home: "TUSH PUSH", away: "HutMessXpress", homeScore: 105.60, awayScore: 96.60 }
      ],
      notes: [
        "Winners: Handegg United, Cee Dees TeeDees, LuckyBallzz7, Twerk, Tush Push",
        "Biggest blowout: Twerk over Gin&Jukes by 47.50",
        "Closest game: Cee Dees TeeDees over Julius's Juicemen by 2.94",
        "Week 1 projections: LuckyBallzz7 108.80, Julius's Juicemen 107.08, Gin&Jukes 107.01, Take Me To Dinner First 104.70, Cee Dees TeeDees 103.78, Twerk 101.08, Handegg United 100.06, Tush Push 99.96, HutMessXpress 99.54, Rush Mode Isaac 96.53",
        "Handegg United: Trevor Lawrence 4 TD, Ashton Jeanty 147 total yards and 2 TD, Dalton Kincaid 130 yards",
        "Titans D/ST lost 10-23 to the Jets"
      ],
      quotes: []
    },
    {
      week: 2,
      headline: "",
      matchups: [
        { home: "Handegg United", away: "Julius's Juicemen", homeScore: 99.70, awayScore: 93.96 },
        { home: "HutMessXpress", away: "Luckyballzz7", homeScore: 142.68, awayScore: 105.68 },
        { home: "TUSH PUSH", away: "Gin&Jukes", homeScore: 127.96, awayScore: 107.30 },
        { home: "Twerk", away: "Rush Mode Isaac", homeScore: 115.52, awayScore: 80.24 },
        { home: "Take Me To Dinner First", away: "Cee Dees TeeDees", homeScore: 108.08, awayScore: 103.18 }
      ],
      notes: [
        "Julius starts three replacements: Josh Jacobs on the Commissioner's Exempt List, Nico Collins out, Steelers D instead of Ravens",
        "Handegg swaps the Titans for the Packers defense just before kickoff"
      ],
      quotes: []
    },
    {
      week: 3,
      headline: "",
      matchups: [
        { home: "Handegg United", away: "Take Me To Dinner First", homeScore: 81.58, awayScore: 129.58 },
        { home: "HutMessXpress", away: "Cee Dees TeeDees", homeScore: 121.96, awayScore: 79.44 },
        { home: "Twerk", away: "TUSH PUSH", homeScore: 91.46, awayScore: 128.24 },
        { home: "Luckyballzz7", away: "Gin&Jukes", homeScore: 108.38, awayScore: 157.44 },
        { home: "Rush Mode Isaac", away: "Julius's Juicemen", homeScore: 114.36, awayScore: 62.22 }
      ],
      notes: [
        "Winners: Take Me To Dinner First, HutMessXpress, Tush Push, Gin&Jukes, Rush Mode Isaac",
        "Biggest blowout: Rush Mode Isaac over Julius's Juicemen by 52.14",
        "Season high: Gin&Jukes 157.44",
        "Tush Push is the last unbeaten team (3-0); Julius's Juicemen still winless (0-3)"
      ],
      quotes: []
    },
    {
      week: 4,
      headline: "",
      matchups: [
        { home: "Handegg United", away: "HutMessXpress", homeScore: 119.98, awayScore: 74.78 },
        { home: "Gin&Jukes", away: "Cee Dees TeeDees", homeScore: 96.94, awayScore: 78.90 },
        { home: "Luckyballzz7", away: "Twerk", homeScore: 147.32, awayScore: 127.42 },
        { home: "Take Me To Dinner First", away: "Julius's Juicemen", homeScore: 112.32, awayScore: 97.82 },
        { home: "Rush Mode Isaac", away: "TUSH PUSH", homeScore: 135.78, awayScore: 105.36 }
      ],
      notes: [
        "Winners: Handegg United, Gin&Jukes, LuckyBallzz7, Take Me To Dinner First, Rush Mode Isaac",
        "Biggest blowout: Handegg United over HutMessXpress by 45.20",
        "Top score: LuckyBallzz7 147.32",
        "Closest game: Take Me To Dinner First over Julius's Juicemen by 14.50",
        "Rush Mode Isaac hands Tush Push its first loss; no unbeaten teams left. Julius's Juicemen 0-4"
      ],
      quotes: []
    },
    {
      week: 5,
      headline: "",
      matchups: [
        { home: "Handegg United", away: "Gin&Jukes", homeScore: 67.64, awayScore: 128.04 },
        { home: "Cee Dees TeeDees", away: "Twerk", homeScore: 112.96, awayScore: 147.10 },
        { home: "Luckyballzz7", away: "TUSH PUSH", homeScore: 117.18, awayScore: 117.24 },
        { home: "HutMessXpress", away: "Julius's Juicemen", homeScore: 168.88, awayScore: 146.68 },
        { home: "Take Me To Dinner First", away: "Rush Mode Isaac", homeScore: 122.56, awayScore: 115.14 }
      ],
      notes: [
        "Winners: Gin&Jukes, Twerk, TUSH PUSH, HutMessXpress, Take Me To Dinner First",
        "Top score: HutMessXpress 168.88, the highest score of the season so far",
        "Biggest blowout: Gin&Jukes over Handegg United by 60.40",
        "Closest game: TUSH PUSH over LuckyBallzz7 by 0.06",
        "Julius's Juicemen post their best score of the season (146.68) and still lose; 0-5"
      ],
      quotes: []
    },
    {
      week: 6,
      headline: "",
      matchups: [
        { home: "Handegg United", away: "Twerk", homeScore: 130.34, awayScore: 76.70 },
        { home: "Gin&Jukes", away: "Julius's Juicemen", homeScore: 64.80, awayScore: 77.18 },
        { home: "Cee Dees TeeDees", away: "TUSH PUSH", homeScore: 97.00, awayScore: 101.62 },
        { home: "Luckyballzz7", away: "Rush Mode Isaac", homeScore: 115.82, awayScore: 78.92 },
        { home: "HutMessXpress", away: "Take Me To Dinner First", homeScore: 103.64, awayScore: 122.96 }
      ],
      notes: [
        "Winners: Handegg United, Julius's Juicemen, TUSH PUSH, LuckyBallzz7, Take Me To Dinner First",
        "Top score: Handegg United 130.34",
        "Biggest blowout: Handegg United over Twerk by 53.64",
        "Closest game: TUSH PUSH over Cee Dees TeeDees by 4.62",
        "Julius's Juicemen get their first win of the season; Cee Dees TeeDees drop to last place"
      ],
      quotes: []
    },
    {
      week: 7,
      headline: "",
      matchups: [
        { home: "Handegg United", away: "TUSH PUSH", homeScore: 101.22, awayScore: 71.02 },
        { home: "Gin&Jukes", away: "Take Me To Dinner First", homeScore: 90.62, awayScore: 113.34 },
        { home: "Cee Dees TeeDees", away: "Luckyballzz7", homeScore: 117.10, awayScore: 128.08 },
        { home: "HutMessXpress", away: "Rush Mode Isaac", homeScore: 118.66, awayScore: 97.90 },
        { home: "Twerk", away: "Julius's Juicemen", homeScore: 68.42, awayScore: 87.40 }
      ],
      notes: [
        "Winners: Handegg United, Take Me To Dinner First, LuckyBallzz7, HutMessXpress, Julius's Juicemen",
        "Top score: LuckyBallzz7 128.08",
        "Biggest blowout: Handegg United over TUSH PUSH by 30.20",
        "Closest game: LuckyBallzz7 over Cee Dees TeeDees by 10.98",
        "Take Me To Dinner First sits alone at the top (6-1); Julius's Juicemen win their second straight"
      ],
      quotes: []
    },
    {
      week: 8,
      headline: "",
      matchups: [
        { home: "Handegg United", away: "Luckyballzz7", homeScore: 80.80, awayScore: 149.88 },
        { home: "Gin&Jukes", away: "HutMessXpress", homeScore: 103.80, awayScore: 120.72 },
        { home: "Cee Dees TeeDees", away: "Rush Mode Isaac", homeScore: 110.58, awayScore: 112.68 },
        { home: "Take Me To Dinner First", away: "Twerk", homeScore: 137.56, awayScore: 81.46 },
        { home: "TUSH PUSH", away: "Julius's Juicemen", homeScore: 111.96, awayScore: 100.10 }
      ],
      notes: [
        "Winners: LuckyBallzz7, HutMessXpress, Rush Mode Isaac, Take Me To Dinner First, TUSH PUSH",
        "Top score: LuckyBallzz7 149.88",
        "Biggest blowout: LuckyBallzz7 over Handegg United by 69.08",
        "Closest game: Rush Mode Isaac over Cee Dees TeeDees by 2.10",
        "Take Me To Dinner First move to 7-1; Cee Dees TeeDees fall to 1-7"
      ],
      quotes: []
    },
    {
      week: 9,
      headline: "",
      matchups: [
        { home: "Handegg United", away: "Cee Dees TeeDees", homeScore: 113.48, awayScore: 86.96 },
        { home: "Gin&Jukes", away: "Rush Mode Isaac", homeScore: 96.26, awayScore: 112.90 },
        { home: "Luckyballzz7", away: "Julius's Juicemen", homeScore: 108.34, awayScore: 123.08 },
        { home: "HutMessXpress", away: "Twerk", homeScore: 112.58, awayScore: 121.56 },
        { home: "Take Me To Dinner First", away: "TUSH PUSH", homeScore: 131.58, awayScore: 118.90 }
      ],
      notes: [
        "Winners: Handegg United, Rush Mode Isaac, Julius's Juicemen, Twerk, Take Me To Dinner First",
        "Top score: Take Me To Dinner First 131.58",
        "Biggest blowout: Handegg United over Cee Dees TeeDees by 26.52",
        "Closest game: Twerk over HutMessXpress by 8.98",
        "Take Me To Dinner First win their eighth straight (8-1); Gin&Jukes have lost four in a row"
      ],
      quotes: []
    },
    {
      week: 10,
      headline: "",
      matchups: [
        { home: "Handegg United", away: "Rush Mode Isaac", homeScore: 143.68, awayScore: 66.82 },
        { home: "Gin&Jukes", away: "Twerk", homeScore: 158.58, awayScore: 89.94 },
        { home: "Cee Dees TeeDees", away: "Julius's Juicemen", homeScore: 96.56, awayScore: 108.52 },
        { home: "Luckyballzz7", away: "Take Me To Dinner First", homeScore: 98.56, awayScore: 127.26 },
        { home: "HutMessXpress", away: "TUSH PUSH", homeScore: 140.76, awayScore: 135.30 }
      ],
      notes: [
        "Winners: Handegg United, Gin&Jukes, Julius's Juicemen, Take Me To Dinner First, HutMessXpress",
        "Top score: Gin&Jukes 158.58",
        "Biggest blowout: Handegg United over Rush Mode Isaac by 76.86",
        "Closest game: HutMessXpress over TUSH PUSH by 5.46",
        "Take Me To Dinner First improve to 9-1; Handegg United climb to second, Gin&Jukes snap their losing streak"
      ],
      quotes: []
    },
    {
      week: 11,
      headline: "",
      matchups: [
        { home: "Handegg United", away: "Julius's Juicemen", homeScore: 114.46, awayScore: 121.50 },
        { home: "Gin&Jukes", away: "TUSH PUSH", homeScore: 126.54, awayScore: 115.46 },
        { home: "Cee Dees TeeDees", away: "Take Me To Dinner First", homeScore: 112.16, awayScore: 90.60 },
        { home: "Luckyballzz7", away: "HutMessXpress", homeScore: 102.10, awayScore: 98.12 },
        { home: "Rush Mode Isaac", away: "Twerk", homeScore: 96.86, awayScore: 89.16 }
      ],
      notes: [
        "Winners: Julius's Juicemen, Gin&Jukes, Cee Dees TeeDees, Luckyballzz7, Rush Mode Isaac",
        "Top score: Gin&Jukes 126.54",
        "Biggest blowout: Cee Dees TeeDees over Take Me To Dinner First by 21.56",
        "Closest game: Luckyballzz7 over HutMessXpress by 3.98",
        "Cee Dees TeeDees stun the leaders for their second win; Julius's Juicemen hand Handegg United a fourth loss"
      ],
      quotes: []
    },
    {
      week: 12,
      headline: "",
      matchups: [
        { home: "Handegg United", away: "Take Me To Dinner First", homeScore: 97.64, awayScore: 93.10 },
        { home: "Gin&Jukes", away: "Luckyballzz7", homeScore: 179.40, awayScore: 133.24 },
        { home: "Cee Dees TeeDees", away: "HutMessXpress", homeScore: 125.80, awayScore: 108.72 },
        { home: "Rush Mode Isaac", away: "Julius's Juicemen", homeScore: 123.82, awayScore: 148.84 },
        { home: "TUSH PUSH", away: "Twerk", homeScore: 96.36, awayScore: 116.64 }
      ],
      notes: [
        "Winners: Handegg United, Gin&Jukes, Cee Dees TeeDees, Julius's Juicemen, Twerk",
        "Top score: Gin&Jukes 179.40",
        "Biggest blowout: Gin&Jukes over Luckyballzz7 by 46.16",
        "Closest game: Handegg United over Take Me To Dinner First by 4.54",
        "Gin&Jukes explode for 179.40; Handegg United beat the leaders and close to one game behind"
      ],
      quotes: []
    },
    {
      week: 13,
      headline: "",
      matchups: [
        { home: "Handegg United", away: "HutMessXpress", homeScore: 105.76, awayScore: 84.66 },
        { home: "Gin&Jukes", away: "Cee Dees TeeDees", homeScore: 87.26, awayScore: 81.80 },
        { home: "Luckyballzz7", away: "Twerk", homeScore: 60.04, awayScore: 138.98 },
        { home: "Take Me To Dinner First", away: "Julius's Juicemen", homeScore: 119.62, awayScore: 86.82 },
        { home: "Rush Mode Isaac", away: "TUSH PUSH", homeScore: 89.92, awayScore: 99.30 }
      ],
      notes: [
        "Winners: Handegg United, Gin&Jukes, Twerk, Take Me To Dinner First, TUSH PUSH",
        "Top score: Twerk 138.98",
        "Biggest blowout: Twerk over Luckyballzz7 by 78.94",
        "Closest game: Gin&Jukes over Cee Dees TeeDees by 5.46",
        "Take Me To Dinner First and Handegg United lock up the two first-round byes; four teams at 6-7 fight for the last spots"
      ],
      quotes: []
    },
    {
      week: 14,
      headline: "",
      matchups: [
        { home: "Handegg United", away: "Gin&Jukes", homeScore: 114.76, awayScore: 153.18 },
        { home: "HutMessXpress", away: "Julius's Juicemen", homeScore: 155.34, awayScore: 88.94 },
        { home: "TUSH PUSH", away: "Luckyballzz7", homeScore: 100.48, awayScore: 123.08 },
        { home: "Rush Mode Isaac", away: "Take Me To Dinner First", homeScore: 88.94, awayScore: 106.38 },
        { home: "Twerk", away: "Cee Dees TeeDees", homeScore: 114.24, awayScore: 80.66 }
      ],
      notes: [
        "Winners: Gin&Jukes, HutMessXpress, Luckyballzz7, Take Me To Dinner First, Twerk",
        "Top score: HutMessXpress 155.34",
        "Biggest blowout: HutMessXpress over Julius's Juicemen by 66.40",
        "Closest game: Take Me To Dinner First over Rush Mode Isaac by 17.44",
        "Gin&Jukes take the regular-season points title by 2.92 over HutMessXpress; Twerk miss the playoffs on points at 7-7"
      ],
      quotes: []
    }
  ],

  /* Trade tracker: players a manager brought in (trade or waiver/free agent) and the points they scored
     in that manager's starting lineup until dropped or traded away. Playoff weeks count only while alive. */
  tradeTracker: {
    throughWeek: 12,
    managers: [
      { m: "gin", team: "Gin&Jukes", trades: 1, pickups: 31, ptsTrades: 24.8, ptsPickups: 347.46, best: { name: "Vikings D/ST", pts: 54, via: "pickup" } },
      { m: "ceedee", team: "Cee Dees TeeDees", trades: 2, pickups: 32, ptsTrades: 96.7, ptsPickups: 510.44, best: { name: "Jayden Daniels", pts: 130.72, via: "pickup" } },
      { m: "nathan", team: "Luckyballzz7", trades: 0, pickups: 20, ptsTrades: 0, ptsPickups: 165.82, best: { name: "Texans D/ST", pts: 35, via: "pickup" } },
      { m: "johannes", team: "Handegg United", trades: 3, pickups: 54, ptsTrades: 230.4, ptsPickups: 492.22, best: { name: "Trevor Lawrence", pts: 151.02, via: "pickup" } },
      { m: "hutmess", team: "HutMessXpress", trades: 0, pickups: 6, ptsTrades: 0, ptsPickups: 241.08, best: { name: "Jordan Love", pts: 134.98, via: "pickup" } },
      { m: "dinner", team: "Take Me To Dinner First", trades: 0, pickups: 33, ptsTrades: 0, ptsPickups: 303.5, best: { name: "Braelon Allen", pts: 68.2, via: "pickup" } },
      { m: "isaac", team: "Rush Mode Isaac", trades: 0, pickups: 15, ptsTrades: 0, ptsPickups: 342.8, best: { name: "Kirk Cousins", pts: 68.1, via: "pickup" } },
      { m: "tush", team: "TUSH PUSH", trades: 2, pickups: 17, ptsTrades: 220.86, ptsPickups: 220.72, best: { name: "Puka Nacua", pts: 128.7, via: "trade" } },
      { m: "twerk", team: "Twerk", trades: 0, pickups: 14, ptsTrades: 0, ptsPickups: 123.92, best: { name: "Spencer Shrader", pts: 58, via: "pickup" } },
      { m: "julius", team: "Julius's Juicemen", trades: 4, pickups: 35, ptsTrades: 389.26, ptsPickups: 516.94, best: { name: "Bucky Irving", pts: 159.7, via: "trade" } }
    ],
    deals: [
      { week: 11, sides: [
        { m: "tush", team: "TUSH PUSH", got: [["Patrick Mahomes", "QB", 7.16]] },
        { m: "julius", team: "Julius's Juicemen", got: [["Sam LaPorta", "TE", 20.1]] } ] },
      { week: 9, sides: [
        { m: "ceedee", team: "Cee Dees TeeDees", got: [["Bhayshul Tuten", "RB", 34.5], ["Rashee Rice", "WR", 18.1]] },
        { m: "johannes", team: "Handegg United", got: [["Amon-Ra St. Brown", "WR", 66.7], ["Saquon Barkley", "RB", 22.4]] } ] },
      { week: 8, sides: [
        { m: "gin", team: "Gin&Jukes", got: [["Colston Loveland", "TE", 24.8]] },
        { m: "johannes", team: "Handegg United", got: [["Ollie Gordon II", "RB", 35], ["Denzel Boston", "WR", 0]] } ] },
      { week: 5, sides: [
        { m: "ceedee", team: "Cee Dees TeeDees", got: [["Jalen Hurts", "QB", 0], ["DeVonta Smith", "WR", 44.1]] },
        { m: "julius", team: "Julius's Juicemen", got: [["Patrick Mahomes", "QB", 34.96], ["Mike Evans", "WR", 22.8]] } ] },
      { week: 4, sides: [
        { m: "tush", team: "TUSH PUSH", got: [["Puka Nacua", "WR", 128.7], ["Blake Corum", "RB", 85]] },
        { m: "julius", team: "Julius's Juicemen", got: [["Kyren Williams", "RB", 112.3], ["Ladd McConkey", "WR", 0]] } ] },
      { week: 4, sides: [
        { m: "johannes", team: "Handegg United", got: [["Nico Collins", "WR", 106.3]] },
        { m: "julius", team: "Julius's Juicemen", got: [["Bucky Irving", "RB", 159.7], ["Dalton Kincaid", "TE", 39.4]] } ] }
    ]
  }, // end tradeTracker

  trades: [
    // { date: "", teams: ["", ""], gave: "", got: "", verdict: "" }
  ],

  awards: [
    // { title: "Manager of the year", winner: "", detail: "" }
  ],

  /* Straight from the group chat: only the funny stuff and the blunders.
     type "blunder": title + optional quote { text, by }; type "quote": text, by, optional reply */
  quotes: [
    { type: "quote", date: "2026-07-26", by: "johannes", text: "100% of Buy-In Bowl titles currently live at my place. Prep accordingly." },
    { type: "blunder", date: "2026-08-11", by: "nathan", title: "Didn't read the pinned keeper rules",
      quote: { text: "Oh I ain't reading that novel.", by: "nathan" } },
    { type: "quote", date: "2026-08-13", by: "gin", text: "We don't reward losers 🙃 It's called Managed Democracy." },
    { type: "quote", date: "2026-08-14", by: "nathan", text: "I think we punish the winner. That's the most hated person in the league after all." },
    { type: "quote", date: "2026-08-14", by: "isaac", text: "Punishment idea: fly to Germany, order a beer and criticize their pour." },
    { type: "quote", date: "2026-08-22", by: "julius", text: "I have no idea what I'm doing but let's go 🍻" },
    { type: "blunder", date: "2026-09-16", by: "hutmess", title: "Drafted Fernando Mendoza, got roasted, dropped him three weeks later",
      quote: { text: "I'm drilled for drafting Mendoza 😅", by: "hutmess" } },
    { type: "quote", date: "2026-09-15", by: "gin", text: "I vote to recalculate week 1 without TEs." },
    { type: "quote", date: "2026-09-15", by: "gin", text: "9th place. Seems familiar from last year… 🤔" },
    { type: "blunder", date: "2026-09-20", by: "johannes", title: "Up 30 in the projection, losing twenty minutes later",
      quote: { text: "Idk how all you veterans handle the emotional roller coaster every weekend 😂", by: "johannes" } }
  ],

  // Screenshots and photos. Files go in /media.
  gallery: [
    // { file: "media/2026-week01.png", caption: "" }
  ],

  // Post-draft rosters — the snapshot that pays off later
  rosters: [
    { team: "Handegg United",
      starters: ["QB J. Dart NYG", "RB A. Jeanty LV", "RB J. Love ARI", "WR C. Lamb DAL", "WR R. Rice KC", "TE D. Kincaid BUF", "FLEX B. Irving TB", "K J. Bates DET", "DEF Titans"],
      bench: ["T. McLaurin WAS", "B. Tuten JAX", "B. Thomas Jr. JAX", "K. Monangai CHI", "T. Allgeier ARI", "C. Douglas MIA"] },
    { team: "Rush Mode Isaac",
      starters: ["QB J. Daniels WAS", "RB B. Robinson ATL", "RB C. Skattebo NYG", "WR D. Metcalf PIT", "WR K. Allen IND", "TE B. Bowers LV", "FLEX R. Stevenson NE", "K K. Fairbairn HOU", "DEF Seahawks"],
      bench: ["D. Laube LV", "M. Harrison Jr. ARI", "X. Gipson NYG", "T. Kelce KC", "Q. Johnston LAC", "J. Goff DET"] },
    { team: "Gin&Jukes",
      starters: ["QB L. Jackson BAL", "RB J. Gibbs DET", "RB O. Hampton LAC", "WR A. Brown NE", "WR G. Wilson NYJ", "TE C. Loveland CHI", "FLEX J. Williams DET", "K E. McPherson CIN", "DEF Chargers"],
      bench: ["R. Dowdle PIT", "P. Washington JAX", "C. Hubbard CAR", "C. Williams CHI", "W. Robinson TEN", "R. White WAS"] },
    { team: "Twerk",
      starters: ["QB J. Allen BUF", "RB J. Williams DAL", "RB T. Etienne Jr. NO", "WR J. Jefferson MIN", "WR T. McMillan CAR", "TE T. Warren IND", "FLEX C. Watson GB", "K J. Myers SEA", "DEF Rams"],
      bench: ["J. Dobbins DEN", "A. Jones Sr. MIN", "M. Pittman Jr. PIT", "M. Andrews BAL", "B. Nix DEN", "K. Shakir BUF"] },
    { team: "LuckyBallzz7",
      starters: ["QB J. Burrow CIN", "RB J. Taylor IND", "RB J. Cook III BUF", "WR C. Olave NO", "WR Z. Flowers BAL", "TE T. Kraft GB", "FLEX T. Higgins CIN", "K C. Boswell PIT", "DEF Jaguars"],
      bench: ["T. Henderson NE", "M. Wilson ARI", "J. Mason MIN", "J. Addison MIN", "R. Doubs NE", "M. Washington Jr. LV"] },
    { team: "Take Me To Dinner First",
      starters: ["QB D. Maye NE", "RB K. Walker III KC", "RB B. Hall NYJ", "WR J. Chase CIN", "WR D. London ATL", "TE K. Pitts Sr. ATL", "FLEX D. Swift CHI", "K C. Dicker LAC", "DEF Broncos"],
      bench: ["Q. Judkins CLE", "C. Tate TEN", "C. Godwin Jr. TB", "S. Diggs WAS", "T. Bigsby PHI", "B. Purdy SF"] },
    { team: "Cee Dees TeeDees",
      starters: ["QB J. Herbert LAC", "RB S. Barkley PHI", "RB D. Montgomery HOU", "WR A. St. Brown DET", "WR M. Nabers NYG", "TE T. McBride ARI", "FLEX J. Waddle DEN", "K B. Aubrey DAL", "DEF Patriots"],
      bench: ["M. Evans SF", "J. Croskey-Merritt WAS", "D. Stribling SF", "T. Lawrence JAX", "C. Rodriguez Jr. JAX", "C. Allen KC"] },
    { team: "Julius's Juicemen",
      starters: ["QB J. Hurts PHI", "RB D. Achane MIA", "RB J. Jacobs GB", "WR P. Nacua LAR", "WR N. Collins HOU", "TE H. Fannin Jr. CLE", "FLEX D. Smith PHI", "K T. Loop BAL", "DEF Ravens"],
      bench: ["R. Odunze CHI", "J. Brooks CAR", "B. Corum LAR", "J. Downs IND", "M. Golden GB", "M. Lloyd GB"] },
    { team: "HutMessXpress",
      starters: ["QB M. Stafford LAR", "RB C. Brown CIN", "RB J. Warren PIT", "WR J. Smith-Njigba SEA", "WR G. Pickens DAL", "TE I. Likely NYG", "FLEX D. Adams LAR", "K C. Little JAX", "DEF Eagles"],
      bench: ["J. Price SEA", "F. Mendoza LV", "T. Pollard TEN", "C. Sutton DEN", "J. Ferguson DAL", "H. Butker KC"] },
    { team: "Tush Push",
      starters: ["QB D. Prescott DAL", "RB C. McCaffrey SF", "RB D. Henry BAL", "WR E. Egbuka TB", "WR L. Burden III CHI", "TE S. LaPorta DET", "FLEX K. Williams LAR", "K C. McLaughlin TB", "DEF Texans"],
      bench: ["L. McConkey LAC", "D. Moore BUF", "G. Kittle SF", "R. Harvey DEN", "A. Pierce IND", "M. Lemon PHI"] }
  ]
};
