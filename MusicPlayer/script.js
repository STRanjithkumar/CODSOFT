const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const progress = document.getElementById("progress");

const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");

const songs = [
{
title:"Sample Song 1",
artist:"Unknown Artist",
src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
cover:"https://picsum.photos/300?random=1"
},
{
title:"Sample Song 2",
artist:"Unknown Artist",
src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
cover:"https://picsum.photos/300?random=2"
},
{
title:"Sample Song 3",
artist:"Unknown Artist",
src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
cover:"https://picsum.photos/300?random=3"
}
];

let songIndex = 0;
let isPlaying = false;

function loadSong(index){

title.textContent = songs[index].title;
artist.textContent = songs[index].artist;
cover.src = songs[index].cover;

audio.src = songs[index].src;

}

loadSong(songIndex);

playBtn.addEventListener("click",()=>{

if(isPlaying){

audio.pause();
playBtn.textContent="▶";
isPlaying=false;

}else{

audio.play();
playBtn.textContent="⏸";
isPlaying=true;

}

});

document.getElementById("next").addEventListener("click",()=>{

songIndex++;

if(songIndex>=songs.length){
songIndex=0;
}

loadSong(songIndex);

audio.play();
playBtn.textContent="⏸";
isPlaying=true;

});

document.getElementById("prev").addEventListener("click",()=>{

songIndex--;

if(songIndex<0){
songIndex=songs.length-1;
}

loadSong(songIndex);

audio.play();
playBtn.textContent="⏸";
isPlaying=true;

});

audio.addEventListener("timeupdate",()=>{

const value=(audio.currentTime/audio.duration)*100;

progress.value=value||0;

});

progress.addEventListener("input",()=>{

audio.currentTime=(progress.value/100)*audio.duration;

});

audio.addEventListener("ended",()=>{

songIndex++;

if(songIndex>=songs.length){
songIndex=0;
}

loadSong(songIndex);

audio.play();

});