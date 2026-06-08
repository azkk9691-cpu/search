const mevalar = [
    { nomi: 'interstellar', rasmi: 'https://static.kinoafisha.info/k/articles/1200/upload/articles/221744382058.jpg?w=200&h=200&fit=crop' },
    { nomi: 'batman', rasmi: 'https://beam-images.warnermediacdn.com/BEAM_LWM_DELIVERABLES/dfa50804-e6f6-4fa2-a732-693dbc50527b/37082735-6715-11ef-96ad-02805d6a02df?host=wbd-images.prod-vod.h264.io&partner=beamcom?w=190&h=200&fit=crop' },
    { nomi: 'forsaj', rasmi: 'https://img.imidge.com.ua/upload/medialibrary/15d/the-fast-and-the-furious-7.jpg?w=200&h=200&fit=crop' },
    { nomi: 'joker', rasmi: 'https://m.media-amazon.com/images/M/MV5BMGQ1ZGZmNTAtM2MyYi00NmZhLTkwYmYtNTNlZDRhMzU2ZTgwXkEyXkFqcGdeQW1yb3NzZXI@._V1_.jpg' },
    { nomi: 'squid game', rasmi: 'https://dnm.nflximg.net/api/v6/2DuQlx0fM4wd1nzqm5BFBi6ILa8/AAAAQVylBzU37ZpOJaV_EWOfGm7R3S6KJxdwj1KUgk7YQNg_vr7mSCnXzWJ7OaLdgqhKCGX2qeyrkWINXY_FJfoeRCsaIylCBHtQczT5GSpoHv7i0L0xCcQtXN4O8mAwzQZQqeUCXyLtVuwjlz50PCU66aV1.jpg?r=0f1'},
    { nomi: 'fnaf2', rasmi: 'https://static0.gamerantimages.com/wordpress/wp-content/uploads/wm/2025/12/five-night-s-at-freddy-s-2-movie-poster-16x9-expanded-version-edit.jpg?w=1600&h=1200&fit=crop'}
];


function qidirish() {

    const soz = document.getElementById('kiritilganSoz').value.toLowerCase();
    
    const topilganMevalar = mevalar.filter(meva => meva.nomi === soz);

    const htmlKod = topilganMevalar.map(meva => {
        return `
            <div class="box">
                <img src="${meva.rasmi}">
                <b>${meva.nomi.toUpperCase()}</b>
            </div>
        `;
    });

    document.getElementById('natija').innerHTML = htmlKod.join('');
}