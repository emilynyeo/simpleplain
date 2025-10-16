import {
    FaLinkedin,
    FaGoogleScholar,
    FaRegIdBadge,
    FaGithub,
} from "react-icons/fa6";


export const UserInfo = {
    name: "Emily Yeo",
    profile_url: "https://github.com/pm25.png",
    headline: "PhD Candidate @ CU Boulder",
    email: "emily.yeo@colorado.edu",
    links: [
        {
            name: "LinkedIn",
            url: "https://www.linkedin.com/in/emily-nadine-yeo",
            icon: FaLinkedin,
        },
        {
            name: "Google Scholar",
            url: "https://scholar.google.com/citations?user=2hGuJ9sAAAAJ&hl=en",
            icon: FaGoogleScholar,
        },
        {
            name: "Résumé",
            url: "https://pm25.github.io/static/media/cv_v3.1ac3c71f.pdf",
            icon: FaRegIdBadge,
        },
        {
            name: "Github",
            url: "https://github.com/pm25",
            icon: FaGithub,
        },
    ],
    // you can use HTML syntax here (e.g. <br/>, <a>, <strong>, ...)
    biography: `
        Hi! I'm Emily, a South African PhD candidate in both the Integrative Physiology and Biomedical Informatics departments. 
        <div class="my-2"></div>
        Outside of work, I enjoy trail running, good wine and playing with our new pup Shaka. 
    `
}