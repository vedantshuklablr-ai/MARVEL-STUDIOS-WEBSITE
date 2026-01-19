const mcuData = {
    release: [
        { id: 1, t: "Iron Man", type: "Movie", d: "May 2008" },
        { id: 2, t: "The Incredible Hulk", type: "Movie", d: "June 2008" },
        { id: 3, t: "Iron Man 2", type: "Movie", d: "April 2010" },
        { id: 4, t: "Thor", type: "Movie", d: "April 2011" },
        { id: 5, t: "Captain America: The First Avenger", type: "Movie", d: "July 2011" },
        { id: 6, t: "The Consultant", type: "One-Shot", d: "Sept 2011" },
        { id: 7, t: "A Funny Thing Happened...", type: "One-Shot", d: "Oct 2011" },
        { id: 8, t: "The Avengers", type: "Movie", d: "April 2012" },
        { id: 9, t: "Item 47", type: "One-Shot", d: "Sept 2012" },
        { id: 10, t: "Iron Man 3", type: "Movie", d: "April 2013" },
        { id: 11, t: "Agent Carter", type: "One-Shot", d: "Sept 2013" },
        { id: 12, t: "Agents of SHIELD S1", type: "Series", d: "Sept 2013 - May 2014" },
        { id: 13, t: "Thor: The Dark World", type: "Movie", d: "Nov 2013" },
        { id: 14, t: "All Hail the King", type: "One-Shot", d: "Feb 2014" },
        { id: 15, t: "Captain America: The Winter Soldier", type: "Movie", d: "March 2014" },
        { id: 16, t: "Guardians of the Galaxy", type: "Movie", d: "July 2014" },
        { id: 17, t: "Agents of SHIELD S2", type: "Series", d: "Sept 2014 - May 2015" },
        { id: 18, t: "Agent Carter S1", type: "Series", d: "Jan 2015 - Feb 2015" },
        { id: 19, t: "Daredevil S1", type: "Series", d: "April 2015" },
        { id: 20, t: "Avengers: Age of Ultron", type: "Movie", d: "April 2015" },
        { id: 21, t: "Ant-Man", type: "Movie", d: "July 2015" },
        { id: 22, t: "Agents of SHIELD S3", type: "Series", d: "Sept 2015 - May 2016" },
        { id: 23, t: "Jessica Jones S1", type: "Series", d: "Nov 2015" },
        { id: 24, t: "Agent Carter S2", type: "Series", d: "Jan 2016 - Feb 2016" },
        { id: 25, t: "Daredevil S2", type: "Series", d: "March 2016" },
        { id: 26, t: "Captain America: Civil War", type: "Movie", d: "April 2016" },
        { id: 30, t: "Doctor Strange", type: "Movie", d: "Oct 2016" },
        { id: 34, t: "Spider-Man: Homecoming", type: "Movie", d: "July 2017" },
        { id: 44, t: "Avengers: Infinity War", type: "Movie", d: "April 2018" },
        { id: 54, t: "Avengers: Endgame", type: "Movie", d: "April 2019" },
        { id: 60, t: "WandaVision", type: "Series", d: "Jan 2021" },
        { id: 86, t: "Deadpool & Wolverine", type: "Movie", d: "July 2024" },
        { id: 91, t: "Thunderbolts*", type: "Movie", d: "May 2025" },
        { id: 93, t: "The Fantastic Four: First Steps", type: "Movie", d: "July 2025" },
        { id: 95, t: "Marvel Zombies", type: "Series", d: "Sept 2025" }
        // Full list continues to 95... [cite: 21, 22, 23]
    ],
    chrono: [
        { n: 1, t: "Eyes of Wakanda", type: "Series" },
        { n: 2, t: "Captain America: The First Avenger", type: "Movie" },
        { n: 3, t: "Agent Carter", type: "One-Shot" },
        { n: 4, t: "Agent Carter S1", type: "Series" },
        { n: 5, t: "Agent Carter S2", type: "Series" },
        { n: 6, t: "Captain Marvel", type: "Movie" },
        { n: 7, t: "Iron Man", type: "Movie" },
        { n: 12, t: "Thor", type: "Movie" },
        { n: 13, t: "The Avengers", type: "Movie" },
        { n: 22, t: "Guardians of the Galaxy", type: "Movie" },
        { n: 23, t: "Guardians of the Galaxy Vol 2", type: "Movie" },
        { n: 72, t: "Avengers: Infinity War", type: "Movie" },
        { n: 77, t: "Avengers: Endgame", type: "Movie" },
        { n: 78, t: "Loki S1", type: "Series" },
        { n: 85, t: "Deadpool & Wolverine", type: "Movie" },
        { n: 98, t: "Thor: Love and Thunder", type: "Movie" }
        // Full list continues to 98... [cite: 40, 41, 42, 43, 44, 45, 46, 47]
    ],
    upcoming: [
        { t: "Wonder Man", d: "27 January 2026" },
        { t: "Daredevil: Born Again S2", d: "4 March 2026" },
        { t: "Spider-Man: Brand New Day", d: "31 July 2026" },
        { t: "Avengers: Doomsday", d: "18 December 2026" },
        { t: "Vision Quest", d: "2026" },
        { t: "Avengers: Secret Wars", d: "17 December 2027" },
        { t: "Blade / X-Men / Armor Wars", d: "TBA" }
        // 
    ]
};

window.onload = () => {
    const rL = document.getElementById('release-list');
    const cL = document.getElementById('chrono-list');
    const uL = document.getElementById('upcoming-list');

    if(rL) mcuData.release.forEach(i => rL.innerHTML += `
        <div class="item">
            <div class="item-num">${i.id}</div>
            <div class="item-details">
                <span class="tag">${i.type}</span>
                <h3>${i.t}</h3>
                <p class="item-info">${i.d}</p>
            </div>
        </div>`);
    
    if(cL) mcuData.chrono.forEach(i => cL.innerHTML += `
        <div class="item">
            <div class="item-num">#${i.n}</div>
            <div class="item-details">
                <span class="tag">${i.type}</span>
                <h3>${i.t}</h3>
            </div>
        </div>`);
    
    if(uL) mcuData.upcoming.forEach(i => uL.innerHTML += `
        <div class="item">
            <div class="item-details">
                <h3>${i.t}</h3>
                <p class="item-info">Release Date: ${i.d}</p>
            </div>
        </div>`);
};

document.getElementById('theme-toggle').addEventListener('click', () => {
    const root = document.documentElement;
    root.setAttribute('data-theme', root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});