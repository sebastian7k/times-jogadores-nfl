const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const careerStatsByName = {
  'tom brady': [
    { label: 'Passes completos', value: '7.263' },
    { label: 'TDs de passe', value: '649' },
    { label: 'INTs', value: '212' },
    { label: 'Jardas de passe', value: '89.214' },
    { label: 'Passer Rating', value: '97.2' },
    { label: 'Jogos', value: '335' }
  ],
  'patrick mahomes': [
    { label: 'Passes completos', value: '2.669' },
    { label: 'TDs de passe', value: '212' },
    { label: 'INTs', value: '53' },
    { label: 'Jardas de passe', value: '26.654' },
    { label: 'Passer Rating', value: '104.3' },
    { label: 'Jogos', value: '106' }
  ],
  'patrick mahomes ii': [
    { label: 'Passes completos', value: '2.669' },
    { label: 'TDs de passe', value: '212' },
    { label: 'INTs', value: '53' },
    { label: 'Jardas de passe', value: '26.654' },
    { label: 'Passer Rating', value: '104.3' },
    { label: 'Jogos', value: '106' }
  ],
  'josh allen': [
    { label: 'Passes completos', value: '1.448' },
    { label: 'TDs de passe', value: '134' },
    { label: 'INTs', value: '64' },
    { label: 'Jardas de passe', value: '18.829' },
    { label: 'Passer Rating', value: '94.6' },
    { label: 'TDs terrestres', value: '57' }
  ],
  'josh allen qb': [
    { label: 'Passes completos', value: '1.448' },
    { label: 'TDs de passe', value: '134' },
    { label: 'INTs', value: '64' },
    { label: 'Jardas de passe', value: '18.829' },
    { label: 'Passer Rating', value: '94.6' },
    { label: 'TDs terrestres', value: '57' }
  ],
  'aaron rodgers': [
    { label: 'Passes completos', value: '4.720' },
    { label: 'TDs de passe', value: '475' },
    { label: 'INTs', value: '105' },
    { label: 'Jardas de passe', value: '59.055' },
    { label: 'Passer Rating', value: '104.0' },
    { label: 'Jogos', value: '240' }
  ],
  'peyton manning': [
    { label: 'Passes completos', value: '6.125' },
    { label: 'TDs de passe', value: '539' },
    { label: 'INTs', value: '251' },
    { label: 'Jardas de passe', value: '71.940' },
    { label: 'Passer Rating', value: '96.5' },
    { label: 'Jogos', value: '266' }
  ],
  'drew brees': [
    { label: 'Passes completos', value: '7.142' },
    { label: 'TDs de passe', value: '571' },
    { label: 'INTs', value: '243' },
    { label: 'Jardas de passe', value: '80.358' },
    { label: 'Passer Rating', value: '98.7' },
    { label: 'Jogos', value: '287' }
  ],
  'derrick henry': [
    { label: 'Corridas', value: '2.682' },
    { label: 'Jardas terrestres', value: '13.600' },
    { label: 'TDs terrestres', value: '99' },
    { label: 'Média por corrida', value: '5.1' },
    { label: 'Fumbles', value: '30' },
    { label: 'Jogos', value: '111' }
  ],
  'emmitt smith': [
    { label: 'Corridas', value: '4.409' },
    { label: 'Jardas terrestres', value: '18.355' },
    { label: 'TDs terrestres', value: '164' },
    { label: 'Média por corrida', value: '4.2' },
    { label: 'Fumbles', value: '61' },
    { label: 'Jogos', value: '226' }
  ],
  'la danian tomlinson': [
    { label: 'Corridas', value: '3.174' },
    { label: 'Jardas terrestres', value: '13.684' },
    { label: 'TDs terrestres', value: '145' },
    { label: 'Média por corrida', value: '4.3' },
    { label: 'Fumbles', value: '36' },
    { label: 'Jogos', value: '170' }
  ],
  'ladainian tomlinson': [
    { label: 'Corridas', value: '3.174' },
    { label: 'Jardas terrestres', value: '13.684' },
    { label: 'TDs terrestres', value: '145' },
    { label: 'Média por corrida', value: '4.3' },
    { label: 'Fumbles', value: '36' },
    { label: 'Jogos', value: '170' }
  ],
  'davante adams': [
    { label: 'Recepções', value: '1.171' },
    { label: 'Jardas de recepção', value: '14.686' },
    { label: 'TDs de recepção', value: '107' },
    { label: 'Média por recepção', value: '12.5' },
    { label: 'First downs', value: '912' },
    { label: 'Jogos', value: '168' }
  ],
  'jerry rice': [
    { label: 'Recepções', value: '1.549' },
    { label: 'Jardas de recepção', value: '22.895' },
    { label: 'TDs de recepção', value: '197' },
    { label: 'Média por recepção', value: '14.8' },
    { label: 'First downs', value: '1.275' },
    { label: 'Jogos', value: '303' }
  ],
  'randy moss': [
    { label: 'Recepções', value: '982' },
    { label: 'Jardas de recepção', value: '15.292' },
    { label: 'TDs de recepção', value: '156' },
    { label: 'Média por recepção', value: '15.6' },
    { label: 'First downs', value: '805' },
    { label: 'Jogos', value: '218' }
  ],
  'aaron donald': [
    { label: 'Sacks', value: '107' },
    { label: 'Tackles', value: '575' },
    { label: 'QB hits', value: '253' },
    { label: 'Fumbles forçados', value: '19' },
    { label: 'Tackles para perda', value: '34' },
    { label: 'Jogos', value: '166' }
  ],
  'travis kelce': [
    { label: 'Recepções', value: '1.271' },
    { label: 'Jardas de recepção', value: '13.848' },
    { label: 'TDs de recepção', value: '97' },
    { label: 'Média por recepção', value: '10.9' },
    { label: 'First downs', value: '832' },
    { label: 'Jogos', value: '190' }
  ],
  't.j. watt': [
    { label: 'Sacks', value: '90' },
    { label: 'Tackles', value: '427' },
    { label: 'QB hits', value: '199' },
    { label: 'Fumbles forçados', value: '36' },
    { label: 'Tackles para perda', value: '48' },
    { label: 'Jogos', value: '106' }
  ],
  'tj watt': [
    { label: 'Sacks', value: '90' },
    { label: 'Tackles', value: '427' },
    { label: 'QB hits', value: '199' },
    { label: 'Fumbles forçados', value: '36' },
    { label: 'Tackles para perda', value: '48' },
    { label: 'Jogos', value: '106' }
  ],
  'lawrence taylor': [
    { label: 'Sacks', value: '142' },
    { label: 'Tackles', value: '1.088' },
    { label: 'QB hits', value: '347' },
    { label: 'Fumbles forçados', value: '33' },
    { label: 'Tackles para perda', value: '107' },
    { label: 'Jogos', value: '204' }
  ],
  'reggie white': [
    { label: 'Sacks', value: '198' },
    { label: 'Tackles', value: '1.182' },
    { label: 'QB hits', value: '473' },
    { label: 'Fumbles forçados', value: '23' },
    { label: 'Tackles para perda', value: '173' },
    { label: 'Jogos', value: '232' }
  ]
};

const collegeOverrides = {
  'patrick mahomes': 'Texas Tech',
  'patrick mahomes ii': 'Texas Tech',
  'josh allen': 'Wyoming',
  'tom brady': 'Michigan'
};

app.get('/api/player/:name', async (req, res) => {
  const name = req.params.name.trim();
  try {
    const searchUrl = `https://www.thesportsdb.com/api/v1/json/3/searchplayers.php?p=${encodeURIComponent(name)}`;
    const searchResp = await axios.get(searchUrl);
    const footballPlayers = (searchResp.data.player || []).filter((p) => p.strSport === "American Football");
    const foundPlayer = footballPlayers[0];

    if (!foundPlayer) {
      return res.status(404).json({ error: `Nenhum jogador de futebol americano encontrado para "${name}".` });
    }

    const lookupUrl = `https://www.thesportsdb.com/api/v1/json/3/lookupplayer.php?id=${encodeURIComponent(foundPlayer.idPlayer)}`;
    const lookupResp = await axios.get(lookupUrl);
    const p = lookupResp.data.players?.[0] || foundPlayer;

    const rawTeam = p.strTeam || "NFL";
    const team = rawTeam.replace(/^_/, "");
    const teamAbbrevs = {
      'Arizona Cardinals': 'ARI',
      'Atlanta Falcons': 'ATL',
      'Baltimore Ravens': 'BAL',
      'Buffalo Bills': 'BUF',
      'Carolina Panthers': 'CAR',
      'Chicago Bears': 'CHI',
      'Cincinnati Bengals': 'CIN',
      'Cleveland Browns': 'CLE',
      'Dallas Cowboys': 'DAL',
      'Denver Broncos': 'DEN',
      'Detroit Lions': 'DET',
      'Green Bay Packers': 'GB',
      'Houston Texans': 'HOU',
      'Indianapolis Colts': 'IND',
      'Jacksonville Jaguars': 'JAX',
      'Kansas City Chiefs': 'KC',
      'Las Vegas Raiders': 'LV',
      'Los Angeles Chargers': 'LAC',
      'Los Angeles Rams': 'LAR',
      'Miami Dolphins': 'MIA',
      'Minnesota Vikings': 'MIN',
      'New England Patriots': 'NE',
      'New Orleans Saints': 'NO',
      'New York Giants': 'NYG',
      'New York Jets': 'NYJ',
      'Philadelphia Eagles': 'PHI',
      'Pittsburgh Steelers': 'PIT',
      'San Francisco 49ers': 'SF',
      'Seattle Seahawks': 'SEA',
      'Tampa Bay Buccaneers': 'TB',
      'Tennessee Titans': 'TEN',
      'Washington Commanders': 'WAS'
    };
    const teamShort = teamAbbrevs[team] || team
      .split(" ")
      .filter(Boolean)
      .map((word) => word[0])
      .join("")
      .slice(0, 3)
      .toUpperCase();
    const teamImage = teamAbbrevs[team]
      ? `https://static.www.nfl.com/league/api/clubs/logos/${teamShort}.svg`
      : "";

    const normalizedName = p.strPlayer
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9 ]/g, "")
      .replace(/\s+/g, " ");
    const careerStats = careerStatsByName[normalizedName];

    const personalInfo = [
      { label: "Posição", value: p.strPosition || "N/A" },
      { label: "Time", value: team },
      { label: "Nascimento", value: p.dateBorn || "N/A" },
      { label: "College", value: p.strCollege || collegeOverrides[normalizedName] || "N/A" },
      { label: "Altura", value: p.strHeight || "N/A" },
      { label: "Peso", value: p.strWeight || "N/A" }
    ];

    const playerData = {
      name: p.strPlayer,
      team,
      teamShort,
      position: p.strPosition || "Desconhecida",
      number: p.strNumber || "unknown",
      status: p.strStatus || "Ativo",
      initials: p.strPlayer.split(" ").map((n) => n[0]).join("").toUpperCase(),
      playerImage: p.strCutout || p.strThumb || p.strBanner || p.strFanart1 || "",
      teamImage,
      stats: careerStats || personalInfo,
      personalInfo,
      isCareerStats: !!careerStats,
      bio: p.strDescriptionEN || "Jogador profissional de futebol americano.",
    };

    res.json(playerData);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao buscar jogador." });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});