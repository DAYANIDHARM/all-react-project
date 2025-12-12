import { AppBar, Toolbar, IconButton, Button, ButtonGroup, Box, Container, Typography } from '@mui/material';
import image from './image/images-removebg-preview.png';

function BasicExample() {
  const users = [
    {"id":21,"name":"Aqua Morty","status":"unknown","species":"Humanoid","type":"Fish-Person","gender":"Male","origin":{"name":"unknown","url":""},"location":{"name":"Citadel of Ricks","url":"https://rickandmortyapi.com/api/location/3"},"image":"https://rickandmortyapi.com/api/character/avatar/21.jpeg","episode":["https://rickandmortyapi.com/api/episode/10","https://rickandmortyapi.com/api/episode/22"],"url":"https://rickandmortyapi.com/api/character/21","created":"2017-11-04T22:39:48.055Z","seen":"Total Rickall"},

    {"id":53,"name":"Blue Shirt Morty","status":"unknown","species":"Human","type":"","gender":"Male","origin":{"name":"unknown","url":""},"location":{"name":"Citadel of Ricks","url":"https://rickandmortyapi.com/api/location/3"},"image":"https://rickandmortyapi.com/api/character/avatar/53.jpeg","episode":["https://rickandmortyapi.com/api/episode/10"],"url":"https://rickandmortyapi.com/api/character/53","created":"2017-11-05T11:28:38.627Z","seen":"Pickle Rick"},

    {"id":245,"name":"Mrs. Lipkip","status":"Alive","species":"Human","type":"","gender":"Female","origin":{"name":"Earth (Replacement Dimension)","url":"https://rickandmortyapi.com/api/location/20"},"location":{"name":"Earth (Replacement Dimension)","url":"https://rickandmortyapi.com/api/location/20"},"image":"https://rickandmortyapi.com/api/character/avatar/245.jpeg","episode":["https://rickandmortyapi.com/api/episode/30"],"url":"https://rickandmortyapi.com/api/character/245","created":"2017-12-30T18:05:59.999Z","seen":"Raising Gazorpazorp"},

    {"id":253,"name":"Numbericon","status":"unknown","species":"Alien","type":"Numbericon","gender":"unknown","origin":{"name":"unknown","url":""},"location":{"name":"Alphabetrium","url":"https://rickandmortyapi.com/api/location/43"},"image":"https://rickandmortyapi.com/api/character/avatar/253.jpeg","episode":["https://rickandmortyapi.com/api/episode/16"],"url":"https://rickandmortyapi.com/api/character/253","created":"2017-12-31T13:04:01.585Z","seen":"Edge of Tomorty: Rick, Die"},

    {"id":301,"name":"Ron Benson","status":"Alive","species":"Alien","type":"Ring-nippled alien","gender":"Male","origin":{"name":"Unity's Planet","url":"https://rickandmortyapi.com/api/location/28"},"location":{"name":"Unity's Planet","url":"https://rickandmortyapi.com/api/location/28"},"image":"https://rickandmortyapi.com/api/character/avatar/301.jpeg","episode":["https://rickandmortyapi.com/api/episode/14"],"url":"https://rickandmortyapi.com/api/character/301","created":"2018-01-05T14:02:20.902Z","seen":"Never Ricking Morty"},

    {"id":687,"name":"Scarecrow Rick","status":"Dead","species":"Robot","type":"Decoy","gender":"Male","origin":{"name":"Earth (Replacement Dimension)","url":"https://rickandmortyapi.com/api/location/20"},"location":{"name":"Earth (Replacement Dimension)","url":"https://rickandmortyapi.com/api/location/20"},"image":"https://rickandmortyapi.com/api/character/avatar/687.jpeg","episode":["https://rickandmortyapi.com/api/episode/43"],"url":"https://rickandmortyapi.com/api/character/687","created":"2021-10-16T15:18:02.052Z","seen":"A Rickconvenient Mort"},
    {"id":32,"name":"Bearded Lady","status":"Dead","species":"Alien","type":"Parasite","gender":"Female","origin":{"name":"unknown","url":""},"location":{"name":"Earth (Replacement Dimension)","url":"https://rickandmortyapi.com/api/location/20"},"image":"https://rickandmortyapi.com/api/character/avatar/32.jpeg","episode":["https://rickandmortyapi.com/api/episode/15"],"url":"https://rickandmortyapi.com/api/character/32","created":"2017-11-05T09:18:04.184Z","seen":"Total Rickall"},
    {"id":70,"name":"Concerto","status":"Dead","species":"Humanoid","type":"","gender":"Male","origin":{"name":"unknown","url":""},"location":{"name":"unknown","url":""},"image":"https://rickandmortyapi.com/api/character/avatar/70.jpeg","episode":["https://rickandmortyapi.com/api/episode/24"],"url":"https://rickandmortyapi.com/api/character/70","created":"2017-11-30T11:31:41.926Z","seen":"Pickle Rick"},
    {"id":230,"name":"Morty Jr.","status":"Alive","species":"Humanoid","type":"Human Gazorpian","gender":"Male","origin":{"name":"Earth (Replacement Dimension)","url":"https://rickandmortyapi.com/api/location/20"},"location":{"name":"Earth (Replacement Dimension)","url":"https://rickandmortyapi.com/api/location/20"},"image":"https://rickandmortyapi.com/api/character/avatar/230.jpeg","episode":["https://rickandmortyapi.com/api/episode/7"],"url":"https://rickandmortyapi.com/api/character/230","created":"2017-12-30T16:20:51.391Z","seen":"Raising Gazorpazorp"},
    {"id":494,"name":"Crystal Poacher","status":"Dead","species":"Alien","type":"","gender":"Male","origin":{"name":"unknown","url":""},"location":{"name":"Forbodulon Prime","url":"https://rickandmortyapi.com/api/location/79"},"image":"https://rickandmortyapi.com/api/character/avatar/494.jpeg","episode":["https://rickandmortyapi.com/api/episode/32"],"url":"https://rickandmortyapi.com/api/character/494","created":"2020-05-02T10:05:08.737Z","seen":"Edge of Tomorty: Rick, Die"},
    {"id":626,"name":"Tammy Gueter","status":"Alive","species":"Human","type":"Soulless Puppet","gender":"Female","origin":{"name":"Story Train","url":"https://rickandmortyapi.com/api/location/96"},"location":{"name":"Story Train","url":"https://rickandmortyapi.com/api/location/96"},"image":"https://rickandmortyapi.com/api/character/avatar/626.jpeg","episode":["https://rickandmortyapi.com/api/episode/37"],"url":"https://rickandmortyapi.com/api/character/626","created":"2020-08-06T16:34:20.500Z","seen":"Never Ricking Morty"},
    {"id":725,"name":"Tony Galopagus","status":"Alive","species":"Human","type":"","gender":"Male","origin":{"name":"Earth (Replacement Dimension)","url":"https://rickandmortyapi.com/api/location/20"},"location":{"name":"Earth (Replacement Dimension)","url":"https://rickandmortyapi.com/api/location/20"},"image":"https://rickandmortyapi.com/api/character/avatar/725.jpeg","episode":["https://rickandmortyapi.com/api/episode/44"],"url":"https://rickandmortyapi.com/api/character/725","created":"2021-10-17T10:01:10.143Z","seen":"A Rickconvenient Mort"}
    ];
  return (
   <>
      <AppBar position="static" color="white" elevation={0}>
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Box>
            <IconButton edge="start" color="inherit" aria-label="logo" href="#home">
              <img
                src={image}
                width="50"
                height="50"
                alt="Logo"
              />
            </IconButton>
          </Box>
          
          <Box>
            <Button color="inherit">Docs</Button>
            <Button color="inherit">About</Button>
            <Button 
              variant="outlined" 
              color="warning"
              sx={{ color: 'black', borderColor: 'orange', borderRadius: '10px' }}
            >
              support us
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Box sx={{display: 'flex',justifyContent: 'center',padding: '100px 0px'}}>
        <Typography variant='h1' sx={{fontWeight: 'bold', fontFamily: 'revert-layer', wordSpacing: '5px', letterSpacing: '1px'}}>The Rick and Morty API</Typography>
      </Box>
    </>
  );
}

export default BasicExample;