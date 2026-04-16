import { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [player, setPlayer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const debounceRef = useRef(null);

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

  const collegeOverrides = {
    'patrick mahomes': 'Texas Tech',
    'patrick mahomes ii': 'Texas Tech',
    'josh allen': 'Wyoming',
    'tom brady': 'Michigan'
  };

  const fallbackCareerStatsByName = {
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
    ]
  };

  useEffect(() => {
    if (query.trim().length < 3) {
      setPlayer(null);
      setError("");
      return;
    }
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => fetchPlayer(query.trim()), 600);
    return () => clearTimeout(debounceRef.current);
  }, [query]);

  async function fetchPlayerFromTheSportsDB(name) {
    const searchUrl = `https://www.thesportsdb.com/api/v1/json/3/searchplayers.php?p=${encodeURIComponent(name)}`;
    const searchResp = await fetch(searchUrl);
    const searchData = await searchResp.json();
    const footballPlayers = (searchData.player || []).filter((p) => p.strSport === "American Football");
    const foundPlayer = footballPlayers[0] || searchData.player?.[0];

    if (!foundPlayer) {
      throw new Error(`Nenhum jogador de futebol americano encontrado para "${name}".`);
    }

    const lookupUrl = `https://www.thesportsdb.com/api/v1/json/3/lookupplayer.php?id=${encodeURIComponent(foundPlayer.idPlayer)}`;
    const lookupResp = await fetch(lookupUrl);
    const lookupData = await lookupResp.json();
    const p = lookupData.players?.[0] || foundPlayer;

    const team = (p.strTeam || "NFL").replace(/^_/, "");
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

    const careerStats = fallbackCareerStatsByName[normalizedName];
    const college = p.strCollege || collegeOverrides[normalizedName] || "N/A";
    const personalInfo = [
      { label: "Posição", value: p.strPosition || "N/A" },
      { label: "Time", value: team },
      { label: "Nascimento", value: p.dateBorn || "N/A" },
      { label: "College", value: college },
      { label: "Altura", value: p.strHeight || "N/A" },
      { label: "Peso", value: p.strWeight || "N/A" }
    ];

    return {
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
  }

  async function fetchPlayer(name) {
    setLoading(true);
    setError("");
    setPlayer(null);
    try {
      const resp = await fetch(`http://localhost:3001/api/player/${encodeURIComponent(name)}`);
      if (resp.ok) {
        const playerData = await resp.json();
        setPlayer(playerData);
        return;
      }

      if (resp.status === 404 || resp.status >= 500) {
        const playerData = await fetchPlayerFromTheSportsDB(name);
        setPlayer(playerData);
        return;
      }

      const errorData = await resp.json();
      setError(errorData.error || "Erro ao buscar jogador.");
    } catch (e) {
      try {
        const playerData = await fetchPlayerFromTheSportsDB(name);
        setPlayer(playerData);
      } catch (fallbackError) {
        setError(fallbackError.message || "Erro ao buscar jogador. Verifique se o backend está rodando.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <header className="header">
        <div className="logo">🏈</div>
        <h1>NFL Players</h1>
        <p className="subtitle">
          Busque qualquer jogador da NFL e veja suas estatísticas de carreira
        </p>
      </header>

      <div className="search-wrapper">
        <input
          className="search-input"
          type="text"
          placeholder="Ex: Patrick Mahomes, Tom Brady, Jerry Rice..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus
        />
        {query.length > 0 && query.length < 3 && (
          <p className="hint">Continue digitando...</p>
        )}
      </div>

      <div className="result">
        {loading && (
          <div className="loading">
            <span className="dot" />
            <span className="dot" />
            <span className="dot" />
            <span>Buscando {query}...</span>
          </div>
        )}
        {error && <p className="error">{error}</p>}
        {player && <PlayerCard player={player} />}
        {!loading && !player && !error && query.length === 0 && (
          <p className="hint-center">
            Digite o nome de um jogador para começar
          </p>
        )}
      </div>
    </div>
  );
}

function PlayerCard({ player }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const truncatedBio = player.bio.length > 200 ? player.bio.substring(0, 200) + "..." : player.bio;

  return (
    <div className="card">
      <div className="card-header">
        {player.playerImage ? (
          <img src={player.playerImage} alt={player.name} className="player-image" />
        ) : (
          <div className="avatar">{player.initials}</div>
        )}
        <div className="card-info">
          <h2 className="player-name">{player.name}</h2>
          <div className="badges">
            <div className="team-info">
              {player.teamImage && (
                <img src={player.teamImage} alt={player.team} className="team-logo" />
              )}
              <span className="badge badge-team">{player.team}</span>
            </div>
            <span className="badge badge-pos">{player.position}</span>
            <span className={`badge badge-status ${player.status === "Active" ? "active" : "retired"}`}>
              {player.status === "Active" ? "Ativo" : "Aposentado"}
            </span>
            {player.number && player.number !== "unknown" && (
              <span className="badge badge-number">#{player.number}</span>
            )}
          </div>
          <p className="bio">{isExpanded ? player.bio : truncatedBio}</p>
          {player.bio.length > 200 && (
            <button
              className="bio-button"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? "Ver menos" : "Ver mais"}
            </button>
          )}
        </div>
      </div>

      <div className="stats-grid">
        {player.stats.map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.value}</div>
          </div>
        ))}
      </div>

      {player.isCareerStats && (
        <div className="personal-info">
          <h3 className="personal-title">Informações Pessoais</h3>
          <div className="stats-grid">
            {player.personalInfo.map((s, i) => (
              <div key={i} className="stat-card">
                <div className="stat-label">{s.label}</div>
                <div className="stat-value">{s.value}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;