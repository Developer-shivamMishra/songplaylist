const songs =JSON.parse(localStorage.getItem("songs")) || [{
    title: "Midnight city", artist: "M83", duration: "0:35", audio:'./music/Fairytale Instrumental Slowed.mp3'
},
{
    title: "Dracula", artist: "ttt", duration: "0:29",audio: './music/Dracula.mp3'
},
{
    title: "Starly city", artist: "we", duration: "0:30", audio: './music/Kavkaz - Starly _ English Song.mp3'
},
// {
//     title: "midnight city", artist: "M83", duration: "4:12"
// },
// {
//     title: "midnight city", artist: "M83", duration: "4:12"
// },





]

console.log(songs);

const songTitle = document.getElementById("song-title");
const artistName = document.getElementById("artist-name");
const totalTime = document.getElementById("total-time");
const progress = document.getElementById("progress-bar")
const currenttime = document.getElementById("current-time")

const playBtn = document.getElementById("play-button");
const playicon = document.getElementById("play-icon")
const nextBtn = document.getElementById("next-button");
const prevBtn = document.getElementById("prev-button");



const songInput = document.getElementById("song-inp");
const artistInput = document.getElementById("artist-inp");
// const durationInput = document.getElementById("duration-inp");

const addBtn = document.getElementById("add-btn");

const songList = document.getElementById("song-list");
const songfile = document.getElementById("song-file")
let activeindex= -1;
let isplaying = false;
let currentsong = 0;
//render spng logic
function rednersong(){
    songList.innerHTML = ''
const bedg = document.getElementById("bedge")
bedg.innerText = songs.length + ' song' +(songs.length !== 1 ? "s" : "")
      songs.map((song,index)=>{
   songList.innerHTML +=  `
             <div onclick="playsong(${index}) " class="flex justify-between px-5 cursor-pointer text-[#ffffff8d] ">    <span>   ${
                    index === activeindex && isplaying
                    ? '<i class="ri-play-fill"></i>'
                    : index + 1
                }</span>
               <h1 class="">${song.title} / ${song.artist}</h1> 
            
                <button onclick="deletesong(${index})">
                <i class="ri-delete-bin-6-line"></i>
                </button>
                
                </div>    
                 `
    
  })
}
rednersong()

//playsong logic
const audio = new Audio()
function playsong(index){

    activeindex = index;

    audio.src = songs[index].audio;
    audio.play();
  
    songTitle.innerText = songs[index].title
    artistName.innerText = songs[index].artist
    // totalTime.innerText = songs[index].duration
        playicon.className = "ri-pause-line text-white"
    isplaying = true;
    currentsong = index;

    audio.addEventListener("loadedmetadata", () => {

        let dur = audio.duration

        let min = Math.floor(dur / 60)
        let sec = Math.floor(dur % 60)

        if (sec < 10) sec = "0" + sec

        totalTime.innerText = `${min}:${sec}`
    })
rednersong()
   highlightsong();

}
// playsong()

//highlighting bg logic
function highlightsong(){
document.querySelectorAll("#song-list > div").forEach((el,i)=>{
 if(i === activeindex){
            el.classList.add("bg-gray-200", "text-black")
        } else {
            el.classList.remove("bg-gray-500", "text-white")
        }
})
}

//playbtn logic
playBtn.addEventListener('click',(e)=>{
   if(isplaying){
    audio.pause()
    isplaying = false;
     playicon.className = "ri-play-line text-white"
   }else{
    audio.play()
    isplaying = true
      playicon.className = "ri-pause-line text-white"
   }
})

//previousbtn
prevBtn.addEventListener('click',()=>{
    currentsong--
    if(currentsong < 0){
        currentsong = songs.length-1;
    }
    playsong(currentsong)
})

//nextbtn
nextBtn.addEventListener('click',(e)=>{
    currentsong++

    if(currentsong >= songs.length){
        currentsong = 0;
    }
    playsong(currentsong)
})

//audioadding logic
audio.addEventListener('timeupdate',()=>{
let current = audio.currentTime;
let dur = audio.duration

if(!dur) return
let perc = (current/dur) *100;
progress.style.width = perc+ '%';

let min = Math.floor(current/60)
let sec = Math.floor(current%60)

if (sec <10) {
    sec = "0"+sec
}

currenttime.innerText = `${min}:${sec}`
})

// audioending
audio.addEventListener("ended",()=>{
    currentsong++

    if(currentsong >= songs.length){
currentsong=0;
    }
    playsong(currentsong)
})


// addbutton
addBtn.addEventListener('click', () => {

    let title = songInput.value
    let artist = artistInput.value
   

    let file = songfile.files[0]

    if(!file){
        alert('select a song file')
        return
    }

    let audioURL = URL.createObjectURL(file)

    let newsong = {
        title: title,
        artist: artist,

        audio: audioURL
    }
    

    songs.push(newsong)

    songInput.value = ''
    artistInput.value = ''
    // durationInput.value = ''

    localStorage.setItem("songs", JSON.stringify(songs))

    rednersong()

})

// songdeleting
function deletesong(index){
    songs.splice(index,1)

    if(currentsong === index){
        audio.pause();
        isplaying = false;
        currentsong = 0
    }else if(index < currentsong){
currentsong--
    }
    localStorage.setItem("songs", JSON.stringify(songs))
    rednersong()
}