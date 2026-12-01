// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "Journal articles, conference papers, and preprints in reverse chronological order.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "This is a description of the page. You can modify it in &#39;_pages/cv.md&#39;. You can also change or remove the top pdf download button.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-invited-talk-at-seminar-on-artificial-intelligence-in-healthcare",
          title: 'Invited Talk at Seminar on Artificial Intelligence in Healthcare',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_lyon/";
            },},{id: "news-hi-from-copenhague-i-will-be-visiting-dtu-for-the-next-three-months-so-happy-to-be-here",
          title: 'Hi from Copenhague! I will be visiting DTU for the next three months....',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_DTU/";
            },},{id: "news-in-july-2026-i-completed-my-three-month-research-visit-at-the-technical-university-of-denmark-dtu-where-i-worked-with-ignacio-peis-and-jes-frellsen-on-closed-form-distributional-diffusion-models-thank-you-both-for-hosting-me",
          title: 'In July 2026, I completed my three-month research visit at the Technical University...',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%66%6A%61%76%69%65%72%73%61%65%7A%6D@%75%67%72.%65%73", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/fjsaezm", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=t90OsJ8AAAAJ", "_blank");
        },
      },{
        id: 'social-telegram',
        title: 'telegram',
        section: 'Socials',
        handler: () => {
          window.open("https://telegram.me/saaaez", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
