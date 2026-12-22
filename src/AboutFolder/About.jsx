import axios from 'axios';
import { useEffect } from 'react';
import { useLocalStorage } from 'usehooks-ts';
import Card from '../card';
import useReveal, { revealStyle } from '../useReveal';
import styles from './about.module.css';

// Type your CSES details here
const CSES_ID = 'YOUR_CSES_ID';
const CSES_SOLVED = 0;

function AboutSelf() {
  const [ref, visible] = useReveal();
  const [cf, setCf] = useLocalStorage('cf-rating', null);
  const [others, setOthers] = useLocalStorage('other-ratings', {});

  useEffect(() => {
    // Codeforces: works directly from the browser
    axios.get('https://codeforces.com/api/user.info?handles=Shreyan2752s')
      .then(res => setCf(res.data.result[0].rating ?? null))
      .catch(err => console.error(err));

    // LeetCode, CodeChef, AtCoder: come from api/ratings.js
    axios.get('/api/ratings')
      .then(res => {
        if (typeof res.data === 'object') setOthers(res.data);
      })
      .catch(err => console.error(err));
  }, [setCf, setOthers]);

  // Shows the rating if there is one, otherwise "View profile"
  const show = (rating) => (rating ? `Rating: ${Math.round(rating)}` : 'View profile');

  const profiles = [
    { name: '⚔️ Codeforces', url: 'https://codeforces.com/profile/Shreyan2752s', text: show(cf), bg: '#0B132B', color: '#00EB9B' },
    { name: '🧩 LeetCode', url: 'https://leetcode.com/u/shreyan2752s/', text: show(others.leetcode?.rating), bg: '#1C2541', color: '#FF007F' },
    { name: '👨‍🍳 CodeChef', url: 'https://www.codechef.com/users/shreyan_2752s', text: show(others.codechef?.rating), bg: '#22252A', color: '#3A86FF' },
    { name: '🎯 AtCoder', url: 'https://atcoder.jp/users/shreyan2752s', text: show(others.atcoder?.rating), bg: '#111827', color: '#FFBE0B' },
    
  ];

  const about = [
    { title: '🎓 CS & AI Student', bg: '#FACC15', desc: 'Enrolled at Scaler School of Tech & BITS Pilani. Passionate about full-stack engineering, clean web systems, and UI design.' },
    { title: '⚡ Core Tech Stack', bg: '#FB923C', desc: 'Languages: Java, C++, Python, JS. Web: HTML5, CSS3, React, Tailwind CSS. Tools: Git, GitHub, VS Code, Vercel.' },
    { title: "🚀 What I'm Learning", bg: '#4ADE80', desc: 'Deepening Data Structures & Algorithms (DSA), practicing problem-solving across competitive platforms, and exploring AI web workflows.' },
    { title: '🎮 Beyond Code', bg: '#C084FC', desc: 'Based in Bengaluru, India. Passionate about strategy gaming (Minecraft), audio production, and building side projects.' },
  ];

  return (
    <section ref={ref} style={revealStyle(visible)} className={styles.aboutcontainer}>
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
        {profiles.map(p => (
          <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
            <Card text={p.name} desc={p.text} background={p.bg} textcolor={p.color} desccolor="#ffffff" />
          </a>
        ))}
      </div>

      <h1 className={styles.heading}>Hi I'm Shreyansh</h1>

      <section className={styles.content}>
        <div className={styles.box}>
          {about.map(a => (
            <Card key={a.title} text={a.title} desc={a.desc} background={a.bg} width="100%" height="100%" />
          ))}
        </div>

        <div className={styles.profileColumn}>
          <img src="public/Images/reze1.jpg" alt="Shreyansh" className={styles.profile} />
          <div className={styles.infoCardSmall}>Scaler School of Technology</div>
          <div className={styles.infoCardLarge}>
            Degree: B.Sc in Computer Science<br />
            BITS Pilani
          </div>
        </div>
      </section>
    </section>
  );
}

export default AboutSelf;