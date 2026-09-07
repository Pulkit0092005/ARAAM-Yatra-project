import React, { useState, useEffect, useRef } from "react";

// ---------- COMPLETE UP PLACES LIST (75 districts + famous cities + aliases) ----------
const upPlaces = [
    
  // Official Districts (75)
  { name: "Agra", aliases: [] },
  { name: "Aligarh", aliases: [] },
  { name: "Ambedkar Nagar", aliases: [] },
  { name: "Amethi", aliases: [] },
  { name: "Amroha", aliases: [] },
  { name: "Auraiya", aliases: [] },
  { name: "Ayodhya", aliases: ["Faizabad"] },
  { name: "Azamgarh", aliases: [] },
  { name: "Baghpat", aliases: [] },
  { name: "Bahraich", aliases: [] },
  { name: "Ballia", aliases: [] },
  { name: "Balrampur", aliases: [] },
  { name: "Banda", aliases: [] },
  { name: "Barabanki", aliases: [] },
  { name: "Bareilly", aliases: [] },
  { name: "Basti", aliases: [] },
  { name: "Bhadohi", aliases: ["Sant Ravidas Nagar"] },
  { name: "Bijnor", aliases: [] },
  { name: "Budaun", aliases: [] },
  { name: "Bulandshahr", aliases: [] },
  { name: "Chandauli", aliases: [] },
  { name: "Chitrakoot", aliases: [] },
  { name: "Deoria", aliases: [] },
  { name: "Etah", aliases: [] },
  { name: "Etawah", aliases: [] },
  { name: "Farrukhabad", aliases: [] },
  { name: "Fatehpur", aliases: [] },
  { name: "Firozabad", aliases: [] },
  { name: "Gautam Buddha Nagar", aliases: ["Noida", "Greater Noida"] },
  { name: "Ghaziabad", aliases: ["GZB", "Ghaziabad City"] },
  { name: "Ghazipur", aliases: [] },
  { name: "Gonda", aliases: [] },
  { name: "Gorakhpur", aliases: [] },
  { name: "Hamirpur", aliases: [] },
  { name: "Hapur", aliases: [] },
  { name: "Hardoi", aliases: [] },
  { name: "Hathras", aliases: [] },
  { name: "Jalaun", aliases: [] },
  { name: "Jaunpur", aliases: [] },
  { name: "Jhansi", aliases: [] },
  { name: "Kannauj", aliases: [] },
  { name: "Kanpur Dehat", aliases: ["Kanpur Rural"] },
  { name: "Kanpur Nagar", aliases: ["Kanpur", "Cawnpore"] },
  { name: "Kasganj", aliases: [] },
  { name: "Kaushambi", aliases: [] },
  { name: "Kushinagar", aliases: ["Padrauna"] },
  { name: "Lakhimpur Kheri", aliases: ["Lakhimpur", "Kheri"] },
  { name: "Lalitpur", aliases: [] },
  { name: "Lucknow", aliases: ["Lucknow City"] },
  { name: "Maharajganj", aliases: [] },
  { name: "Mahoba", aliases: [] },
  { name: "Mainpuri", aliases: [] },
  { name: "Mathura", aliases: [] },
  { name: "Mau", aliases: ["Maunath Bhanjan"] },
  { name: "Meerut", aliases: [] },
  { name: "Mirzapur", aliases: [] },
  { name: "Moradabad", aliases: [] },
  { name: "Muzaffarnagar", aliases: [] },
  { name: "Pilibhit", aliases: [] },
  { name: "Pratapgarh", aliases: [] },
  { name: "Prayagraj", aliases: ["Allahabad"] },
  { name: "Raebareli", aliases: ["Rae Bareli"] },
  { name: "Rampur", aliases: [] },
  { name: "Saharanpur", aliases: [] },
  { name: "Sambhal", aliases: [] },
  { name: "Sant Kabir Nagar", aliases: ["Khalilabad"] },
  { name: "Shahjahanpur", aliases: [] },
  { name: "Shamli", aliases: [] },
  { name: "Shravasti", aliases: [] },
  { name: "Siddharthnagar", aliases: ["Naugarh"] },
  { name: "Sitapur", aliases: [] },
  { name: "Sonbhadra", aliases: ["Robertsganj"] },
  { name: "Sultanpur", aliases: [] },
  { name: "Unnao", aliases: [] },
  { name: "Varanasi", aliases: ["Banaras", "Kashi"] },

  // Additional famous towns / cities (not separate districts but commonly used)
  { name: "Greater Noida", aliases: ["Greater Noida City"] },
  { name: "Noida Extension", aliases: ["Noida Ext"] },
  { name: "Loni", aliases: [] },
  { name: "Modinagar", aliases: [] },
  { name: "Dadri", aliases: [] },
  { name: "Firozabad", aliases: [] }, // already district, but keep for visibility
  { name: "Rishikesh", aliases: [] }, // not UP but added for user convenience? optional
];

// Build a flat list of searchable strings: main name + all aliases (lowercase)
const searchablePlaces = [];
upPlaces.forEach(place => {
  searchablePlaces.push({
    display: `${place.name}, Uttar Pradesh, India`,
    city: place.name,
    aliases: place.aliases.map(a => a.toLowerCase())
  });
  // Also add aliases as separate entries so typing "gzb" finds Ghaziabad
  place.aliases.forEach(alias => {
    searchablePlaces.push({
      display: `${place.name}, Uttar Pradesh, India`,
      city: place.name,
      isAlias: true,
      aliasMatch: alias.toLowerCase()
    });
  });
});

const UPLocationInput = ({ onLocationSelect, placeholder, className }) => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (query.length < 2) {
      setSuggestions([]);
      return;
    }

    const lowerQuery = query.toLowerCase();
    const matched = searchablePlaces.filter(item => {
      if (item.isAlias) {
        return item.aliasMatch.includes(lowerQuery);
      } else {
        return item.city.toLowerCase().includes(lowerQuery) ||
               item.display.toLowerCase().includes(lowerQuery);
      }
    }).slice(0, 12); // limit to 12 suggestions

    // Remove duplicates (same display name)
    const unique = [];
    const seen = new Set();
    for (const item of matched) {
      if (!seen.has(item.display)) {
        seen.add(item.display);
        unique.push(item);
      }
    }
    setSuggestions(unique);
    setShowDropdown(unique.length > 0);
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (item) => {
    setQuery(item.display);
    setShowDropdown(false);
    if (onLocationSelect) {
      onLocationSelect({
        display_name: item.display,
        lat: 0,
        lon: 0,
        city: item.city,
      });
    }
  };

  return (
    <div ref={wrapperRef} style={{ position: "relative", width: "100%" }}>
      <input
        type="text"
        className={className}
        placeholder={placeholder || "Type city/district in Uttar Pradesh (e.g., gzb, noida, moradabad)"}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => query.length >= 2 && setShowDropdown(suggestions.length > 0)}
        autoComplete="off"
      />
      {showDropdown && suggestions.length > 0 && (
        <ul className="suggestions-dropdown">
          {suggestions.map((item, idx) => (
            <li key={idx} onClick={() => handleSelect(item)}>
              {item.display}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UPLocationInput;