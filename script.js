const MISSIONS=[
 {year:1957,name:'Sputnik 1',agency:'Roscosmos',dest:'Earth orbit',fact:'The first artificial satellite. Its simple radio beeps announced the start of the Space Age.'},
 {year:1961,name:'Vostok 1',agency:'Roscosmos',dest:'Earth orbit',fact:'Yuri Gagarin became the first human in space, completing one orbit of Earth in 108 minutes.'},
 {year:1969,name:'Apollo 11',agency:'NASA',dest:'The Moon',fact:'Neil Armstrong and Buzz Aldrin landed on the Moon while Michael Collins waited in orbit aboard Columbia.'},
 {year:1971,name:'Salyut 1',agency:'Roscosmos',dest:'Earth orbit',fact:'The first space station, proving crews could live and work in orbit for weeks.'},
 {year:1976,name:'Viking 1',agency:'NASA',dest:'Mars',fact:'The first successful Mars lander, sending back the first clear photos from the Martian surface.'},
 {year:1977,name:'Voyager 1',agency:'NASA',dest:'Interstellar space',fact:'Launched in 1977, it is now the most distant human-made object, carrying the Golden Record.'},
 {year:1981,name:'STS-1 Columbia',agency:'NASA',dest:'Earth orbit',fact:'The first Space Shuttle flight, opening the era of reusable crewed spacecraft.'},
 {year:1990,name:'Hubble Telescope',agency:'NASA',dest:'Earth orbit',fact:'Hubble has transformed astronomy with deep-field images of galaxies billions of light-years away.'},
 {year:1997,name:'Cassini–Huygens',agency:'NASA',dest:'Saturn',fact:'A joint NASA–ESA mission that orbited Saturn for 13 years and landed Huygens on Titan.'},
 {year:1998,name:'ISS Assembly Begins',agency:'NASA',dest:'Earth orbit',fact:'The first module of the International Space Station launched, beginning a partnership of five space agencies.'},
 {year:2004,name:'Rosetta',agency:'ESA',dest:'Comet 67P',fact:'ESA chased a comet for ten years and landed the Philae probe on its surface in 2014.'},
 {year:2008,name:'Chandrayaan-1',agency:'ISRO',dest:'The Moon',fact:'India first lunar mission, which helped confirm water ice in the Moon polar craters.'},
 {year:2010,name:'Hayabusa',agency:'JAXA',dest:'Asteroid Itokawa',fact:'Japan Hayabusa returned asteroid samples to Earth after a seven-year odyssey.'},
 {year:2012,name:'Curiosity Rover',agency:'NASA',dest:'Mars',fact:'A car-sized rover that found evidence Mars once had conditions suitable for life.'},
 {year:2013,name:'Chang\'e 3',agency:'CNSA',dest:'The Moon',fact:'China first soft Moon landing, deploying the Yutu rover on the lunar surface.'},
 {year:2015,name:'New Horizons',agency:'NASA',dest:'Pluto',fact:'After a nine-year flight it revealed Pluto heart-shaped glacier in stunning detail.'},
 {year:2020,name:'Perseverance Rover',agency:'NASA',dest:'Mars',fact:'Collecting rock samples in Jezero Crater and flying the Ingenuity helicopter, the first aircraft on another world.'},
 {year:2021,name:'James Webb Telescope',agency:'NASA',dest:'Sun–Earth L2',fact:'The largest space telescope ever built, seeing the first galaxies with infrared eyes.'},
 {year:2022,name:'Artemis I',agency:'NASA',dest:'The Moon',fact:'An uncrewed Orion capsule looped around the Moon, opening the Artemis return programme.'},
 {year:2023,name:'Chandrayaan-3',agency:'ISRO',dest:'The Moon',fact:'India became the first nation to land near the lunar south pole.'},
 {year:2024,name:'Chang\'e 6',agency:'CNSA',dest:'The Moon',fact:'The first mission to return samples from the far side of the Moon.'}
];
const $=id=>document.getElementById(id);
function eraOf(y){return y<1970?'early':y<2000?'shuttle':'modern';}
function render(){const q=$('search').value.trim().toLowerCase(),era=$('era').value,ag=$('agency').value;
 const shown=MISSIONS.filter(m=>(!era||eraOf(m.year)===era)&&(!ag||m.agency===ag)
  &&(!q||(m.name+' '+m.dest+' '+m.fact).toLowerCase().includes(q)));
 $('count').textContent='Showing '+shown.length+' of '+MISSIONS.length+' missions.';
 $('list').innerHTML=shown.map(m=>'<div class="card" style="cursor:pointer" data-name="'+m.name+'"><div class="row"><span class="chip" style="font-weight:900">'+m.year+'</span><div class="grow" style="flex:1"><b>'+m.name+'</b> <span class="muted">· '+m.agency+' · '+m.dest+'</span></div><span>→</span></div></div>').join('')
  ||'<div class="card"><p class="muted">No missions match. Try clearing the search.</p></div>';
 document.querySelectorAll('[data-name]').forEach(el=>el.onclick=()=>{const m=MISSIONS.find(x=>x.name===el.dataset.name);
  $('detail').innerHTML='<div class="big">'+m.name+' · '+m.year+'</div><p class="muted" style="margin:6px 0">'+m.agency+' → '+m.dest+'</p><p style="line-height:1.65">'+m.fact+'</p>';
  $('detail').scrollIntoView({behavior:'smooth',block:'center'});});}
['search','era','agency'].forEach(id=>$(id).addEventListener('input',render));
render();
