/* Replace the DEMO entries with actual approved project media after visual acceptance.
   type: demo | image | video | youtube | instagram | facebook | embed | link
   url: original public URL for external material (always retained as fallback)
   embedUrl: explicit trusted HTTPS iframe URL for client-hosted media; never guess it.
   src: approved local/HTTPS file for image or video, poster: thumbnail.
   aspect: "vertical" for 9:16. No external embeds load before opening the work.
*/
window.PORTFOLIO_PROJECTS=[
{id:"demo-wide",category:"wide",title:"Film wizerunkowy",subtitle:"16:9 / PODGLĄD UKŁADU",type:"demo",poster:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1100&q=83",description:"Przykładowa kompozycja filmowa. Nie jest realizacją Michała Nickiego."},
{id:"demo-vertical",category:"vertical",title:"Short form / reels",subtitle:"9:16 / PODGLĄD UKŁADU",type:"demo",aspect:"vertical",poster:"https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=82",description:"Przykładowy kadr dla pionowego odtwarzacza."},
{id:"demo-design",category:"design",title:"Komunikacja wizualna",subtitle:"DTP / PODGLĄD UKŁADU",type:"demo",poster:"https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=900&q=82",description:"Miejsce na broszury, billboardy, ulotki i karuzele."},
{id:"demo-photo",category:"photo",title:"Fotografia przestrzeni",subtitle:"FOTOGRAFIA / PODGLĄD UKŁADU",type:"demo",poster:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=82",description:"Stockowy przykład układu fotograficznego."},
{id:"demo-marketing",category:"marketing",title:"Od kreacji do wyniku",subtitle:"META ADS / PODGLĄD UKŁADU",type:"demo",description:"Miejsce na rzeczywiste statystyki, założenia kampanii i wyniki."},
{id:"demo-case",category:"case",title:"Proces produkcyjny",subtitle:"CASE STUDY / PODGLĄD UKŁADU",type:"demo",poster:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1100&q=83",description:"Scenariusz, nagrania, montaż, kreacja, konfiguracja kampanii i wyniki. Przykładowy schemat, bez przypisywania go konkretnemu klientowi."}
];