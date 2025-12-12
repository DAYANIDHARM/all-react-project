import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Typography,
} from '@mui/material';

const Mappage = () => {
  // Store characters, locations, and episodes
  const [characters, setCharacters] = useState([]);
  const [locations, setLocations] = useState([]);
  const [episodes, setEpisodes] = useState([]);

  // Load data once when the component loads
  useEffect(() => {
    loadData();
  }, []);

  // Fetch all 3 APIs 
  const loadData = () => {
    Promise.all([
      axios.get('https://rickandmortyapi.com/api/character'),
      axios.get('https://rickandmortyapi.com/api/location'),
      axios.get('https://rickandmortyapi.com/api/episode'),
    ])
      .then(([charRes, locRes, epiRes]) => {
        setCharacters(charRes.data.results);
        setLocations(locRes.data.results);
        setEpisodes(epiRes.data.results);
      })
      .catch((error) => {
        console.log('Error loading data:', error);
      });
  };

  // Get the name of the first episode
  const getEpisodeName = (character) => {
    if (character.episode.length === 0) return 'Unknown';

    const url = character.episode[0]; // first episode URL
    const parts = url.split('/');
    const id = parseInt(parts[parts.length - 1]);

    const episode = episodes.find(ep => ep.id === id);
    return episode ? episode.name : 'Loading...';
  };

  // Get the location name from the location list
  const getLocationName = (character) => {
    if (!character.location.url) return character.location.name;

    const parts = character.location.url.split('/');
    const id = parseInt(parts[parts.length - 1]);

    const location = locations.find(loc => loc.id === id);
    return location ? location.name : character.location.name;
  };

  return (
    <Box sx={{ bgcolor: '#272b33', padding: '50px 20px' }}>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {characters.map((character) => (
          <Card
            key={character.id}
            sx={{
              display: 'flex',
              width: '570px',
              height: '250px',
              bgcolor: '#3c3e44',
              margin: '0.75rem',
              borderRadius: '10px',
            }}
          >
            <CardMedia
              component="img"
              sx={{ width: '240px', height: '250px' }}
              image={character.image}
              alt={character.name}
            />
            <Box>
              <CardContent
                sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
              >
                {/* Character Name and Status */}
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'white' }}>
                    {character.name}
                  </Typography>
                  <Typography variant="subtitle1" sx={{ color: 'white' }}>
                    <ul>
                      <li>{character.status} - {character.species}</li>
                    </ul>
                  </Typography>
                </Box>

                {/* Last Known Location */}
                <Box sx={{ paddingBottom: '15px' }}>
                  <Typography sx={{ color: '#9e9e9e' }}>
                    Last known location:
                  </Typography>
                  <Typography variant="h6" sx={{ color: 'white' }}>
                    {getLocationName(character)}
                  </Typography>
                </Box>

                {/* First Seen In */}
                <Box>
                  <Typography sx={{ color: '#9e9e9e' }}>
                    First seen in:
                  </Typography>
                  <Typography variant="h6" sx={{ color: 'white' }}>
                    {getEpisodeName(character)}
                  </Typography>
                </Box>
              </CardContent>
            </Box>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default Mappage;
