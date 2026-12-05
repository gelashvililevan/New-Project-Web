const UNKNOWN = "TO BE ADDED";
const UNKNOWN_TIME = "--:--";
function unknownScores() {
  return {
    mine: { ippon: null, wazaAri: null, yuko: null, shidos: null },
    opponent: { ippon: null, wazaAri: null, yuko: null, shidos: null },
  };
}
function createMatch(number, round, outcome, options = {}) {
  return {
    number: String(number).padStart(2, "0"),
    round,
    outcome,
    method: options.method ?? UNKNOWN,
    duration: options.duration ?? UNKNOWN_TIME,
    score: options.score ?? UNKNOWN,
    technique: options.technique ?? UNKNOWN,
    note: options.note ?? "The key moment from this match will be added here.",
    scores: options.scores ?? unknownScores(),
  };
}
function createLessons(count = 2) {
  return Array.from({ length: count }, (_, index) => ({
    title: `LESSON ${String(index + 1).padStart(2, "0")}`,
    text: "The lesson taken from this competition will be added here.",
  }));
}
function createChanges() {
  return [
    {
      before:
        "The technical or mental approach before this competition will be added here.",
      after: "The adjustment made after this competition will be added here.",
    },
  ];
}
function createPreparation() {
  return {
    story:
      "The complete preparation story, expectations and condition before this competition will be added here.",
  };
}
function createProgression() {
  return {
    eyebrow: "ACT 07 · PUT INTO PRACTICE",
    text: "How the lessons from this competition appeared in training and the next chapter will be added here.",
  };
}
export const competitions = {
  "copa-catalunya-2026": {
    id: "copa-catalunya-2026",
    status: "completed",
    chapter: "01",
    season: "2026",
    competition: "Copa Catalunya Absolut",
    date: "11 · 04 · 2026",
    location: "Barcelona, Spain",
    image: "./images/gallery/competitions/copa_catalunya_absolut_final.JPEG",
    medal: "silver",
    placement: "Silver · 2nd Place",
    category: "−90 KG",
    record: "3–1",
    totalMatTime: "07:04",
    ippons: "3",
    fastestWin: "00:56",
    competitors: "9",
    preparation: {
      story:
        "This was my first competition after moving to Barcelona. My goal was still the gold medal: I wanted to test the skills I had been developing and discover how quickly I could adapt to a new environment.",
    },
    matches: [
      createMatch("01", "ROUND ONE", "WIN", {
        method: "IPPON",
        duration: "00:56",
        score: "100 – 000",
        technique: "Soto-Makikomi",
        note: "After establishing my dominant left grip, my opponent made a mistake while trying to break it. I took advantage of the opening and finished the match with a beautiful Soto-Makikomi.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 0, shidos: null },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: null },
        },
      }),
      createMatch("02", "QUARTER-FINAL", "WIN", {
        method: "IPPON",
        duration: "01:38",
        score: "100 – 000",
        technique: "Ko-Soto-Gake",
        note: "Once again, after establishing my dominant left grip, my opponent made a mistake while attempting Yoko-Gake. My stronger grip and positioning allowed me to counter the attack and finish the match with Ko-Soto-Gake.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 0, shidos: null },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: 1 },
        },
      }),
      createMatch("03", "SEMI-FINAL", "WIN", {
        method: "IPPON",
        duration: "01:24",
        score: "100 – 000",
        technique: "Uchi-Mata-Gaeshi",
        note: "By applying constant pressure from the left side, I forced my opponent into a mistake. When he attacked with Uchi-Mata, I countered with Uchi-Mata-Gaeshi and finished the match.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 0, shidos: 1 },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: null },
        },
      }),
      createMatch("04", "FINAL", "LOSS", {
        method: "IPPON",
        duration: "03:42",
        score: "001 – 101",
        technique: "Seoi-Otoshi",
        note: "After conceding a Yuko and being put under pressure in Ne-waza, I fought my way back by scoring a Yuko with Uchi-Mata. I could not take the lead, however, and after receiving two shidos, I tried to break the grip my opponent had been setting up throughout the match. He capitalized on that mistake with a beautiful Seoi-Otoshi in the final 15 seconds.",
        scores: {
          mine: { ippon: 0, wazaAri: 0, yuko: 1, shidos: 2 },
          opponent: { ippon: 1, wazaAri: 0, yuko: 1, shidos: 1 },
        },
      }),
    ],
    lessons: [
      {
        title: "PRESSURE",
        text: "I constantly pressured my opponents, forcing mistakes and creating opportunities. In the final, however, I could not maintain that same pressure.",
      },
      {
        title: "ADAPTATION",
        text: "Despite the challenges that shaped the result, I could feel myself progressing between matches. After every fight, I adapted and created a clearer plan for the next one. Most importantly, I adjusted to a new environment much faster than I expected. That ability helped me add new skills that influenced every competition that followed.",
      },
      {
        title: "TRANSITIONS",
        text: "My opponent in the final transitioned extremely well from standing to groundwork. His constant pressure affected my endurance and focus, eventually forcing the mistakes that decided the match.",
      },
    ],
    changes: [
      {
        before:
          "Before this competition, I had not realized how underdeveloped my groundwork was or how heavily I relied on standing techniques.",
        after:
          "When I left the pavilion, I felt like a different athlete from the one who had arrived that morning. I had progressed between every match, adapted faster than I expected and gained a clearer understanding of why I lost the final. The athlete after the first match was not the same athlete after the second, the third or the final. That ability to learn in real time became the most important lesson I took from this competition.",
      },
    ],
    progression: {
      eyebrow: "ACT 07 · PUT INTO PRACTICE",
      text: "After adding groundwork and transition skills to my game, I began putting them into practice in the competitions that followed. In a very short time, I could see how much they improved my overall performance and results against much stronger fields.",
    },
    navigation: {
      previous: null,
      next: { id: "super-copa-espana-barcelona-2026" },
    },
  },
  "super-copa-espana-barcelona-2026": {
    id: "super-copa-espana-barcelona-2026",
    status: "completed",
    chapter: "02",
    season: "2026",
    competition: "Super Copa de España Absolut",
    date: "02 · 05 · 2026",
    location: "Barcelona, Spain",
    image:
      "./images/gallery/competitions/super_copa_de_espana_ciutat_de_barcelona_semi_final_3.jpg",
    medal: "silver",
    placement: "Silver · 2nd Place",
    category: "−90 KG",
    record: "3–1",
    totalMatTime: "13:46",
    ippons: "2",
    fastestWin: "00:34",
    competitors: "20",
    preparation: {
      story:
        "This was my first Super Copa, and I was excited to test myself against a stronger field of competitors. I also wanted to revisit the weaknesses exposed by my previous competition and discover how much progress I had made since then.",
    },
    matches: [
      createMatch("01", "ROUND ONE", "WIN", {
        method: "IPPON",
        duration: "00:34",
        score: "100 – 000",
        technique: "O-Soto-Gari",
        note: "My opponent was very tall and physically strong, but I established my grip and control within the opening seconds. I attacked with a one-handed drop O-Soto-Gari, and while attempting to defend the throw, he was injured and unable to continue the match.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 0, shidos: null },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: null },
        },
      }),
      createMatch("02", "QUARTER-FINAL", "WIN", {
        method: "IPPON",
        duration: "00:46",
        score: "100 – 000",
        technique: "Uchi-Mata",
        note: "After conceding a Yuko in the first minute, I spent the rest of regulation time searching for an equalizer. In the final seconds, I scored with Sumi-Gaeshi and forced the match into golden score. Despite receiving two shidos and suffering an injury early in golden score, I stayed composed and scored another Yuko with the same technique to win the match.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 0, shidos: null },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: null },
        },
      }),
      createMatch("03", "SEMI-FINAL", "WIN", {
        method: "YUKO",
        duration: "GS 07:36",
        score: "002 – 001",
        technique: "2X Sumi-Gaeshi",
        note: "After being scored yuko in the first minute of the match, I was constantly trying to even the score and in the last seconds of the match I was able to score a beautiful Sumi-Gaeshi and even the score, after that I got 2 shidos, but I did my best in golden score I got another yuko in the same style and finish the match.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 0, shidos: 2 },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: 1 },
        },
      }),
      createMatch("04", "FINAL", "LOSS", {
        method: "IPPON",
        duration: "GS 05:12",
        score: "000 – 100",
        technique: "Sasae-Tsuri-Komi-Ashi",
        note: "After a full match of difficult grip fighting, both of us had opportunities, but neither could take the lead during regulation time. One minute into golden score, I was unable to stop my opponent from establishing his strongest grip. He took advantage and scored with a beautiful Sasae-Tsurikomi-Ashi to decide the final.",
        scores: {
          mine: { ippon: 0, wazaAri: 0, yuko: 0, shidos: 2 },
          opponent: { ippon: 1, wazaAri: 0, yuko: 0, shidos: 1 },
        },
      }),
    ],
    lessons: [
      {
        title: "CARDIO",
        text: "The semifinal showed me that I could remain focused and follow my game plan deep into golden score. Even after falling behind, receiving two shidos and suffering an injury, my endurance kept me in the match long enough to find the winning score.",
      },
      {
        title: "MENTALITY",
        text: "Tiredness, pain and pressure were all telling me to stop, but I refused to quit. I learned that when the body begins asking for a way out, a disciplined mind can keep the fight alive.",
      },
    ],
    changes: [
      {
        before:
          "The night before the competition, I discovered that my opening match would be against the second seed, one of the strongest competitors in the draw. He was very tall, and because our contest was number 20, I would also have to manage a long wait before stepping onto the mat.",
        after:
          "The opening match ended after my opponent was injured while defending the throw, and I advanced through the quarter-final with a quick win. The semi-final then became a long and difficult test. I was injured early in golden score, but I remained focused and found a way to win. By the final, the injury had worsened and the semifinal had taken much of my energy. I could not perform at my best, but the progress I saw in my endurance, adaptability and mentality mattered far more than the result alone.",
      },
    ],
    progression: {
      eyebrow: "ACT 07 · PUT INTO PRACTICE",
      text: "This competition revealed that mentality and physical endurance were becoming two of my strongest weapons. I could also see clear progress in my tactics, techniques, groundwork and ability to adapt between matches. In the competitions that followed, I continued sharpening those qualities and turning them into a more complete style of judo.",
    },
    navigation: {
      previous: { id: "copa-catalunya-2026" },
      next: { id: "vila-salou-teams-2026" },
    },
  },
  "vila-salou-teams-2026": {
    id: "vila-salou-teams-2026",
    status: "completed",
    chapter: "03",
    season: "2026",
    competition: "Vila Salou Trophy Teams",
    date: "09 · 05 · 2026",
    location: "Salou, Spain",
    image: "./images/gallery/podiums/salou_team_competition.JPG",
    medal: "gold",
    placement: "Gold · 1st Place",
    category: "−90 KG",
    record: "3–1",
    totalMatTime: "08:05",
    ippons: "3",
    fastestWin: "00:14",
    competitorsLabel: "Teams",
    competitors: "6",
    preparation: {
      story:
        "This was my first team competition, and I was excited to test my ability to adapt once again. The competition format was completely different from anything I had experienced before, and every individual fight contributed to something larger than my own result.",
    },

    matches: [
      createMatch("01", "ROUND ONE", "WIN", {
        method: "IPPON",
        duration: "01:32",
        score: "110 – 001",
        technique: "Sumi-Gaeshi & Ko-Soto-Gake",
        note: "After scoring a beautiful Waza-ari with Sumi-Gaeshi in the opening seconds, I briefly lost focus and conceded a Yuko from Seoi-Otoshi. That score brought my concentration back. When my opponent attacked again, I countered with Ko-Soto-Gake and finished the match by Ippon. The team won the opening round 4–1.",
        scores: {
          mine: { ippon: 1, wazaAri: 1, yuko: 0, shidos: null },
          opponent: { ippon: 0, wazaAri: 0, yuko: 1, shidos: 1 },
        },
      }),
      createMatch("02", "ROUND TWO", "LOSS", {
        method: "YUKO",
        duration: "04:00",
        score: "000 – 001",
        technique: "Kata-Guruma",
        note: "After difficult grip fighting in the first minute, my opponent scored a Yuko. From that moment, I applied constant pressure and forced him to receive two shidos. By the time I realized I needed to attack more aggressively, there was not enough time left to change the result. Despite my loss, the team won the round 3–2 and advanced to the semifinal.",
        scores: {
          mine: { ippon: 0, wazaAri: 0, yuko: 0, shidos: null },
          opponent: { ippon: 0, wazaAri: 0, yuko: 1, shidos: 2 },
        },
      }),
      createMatch("03", "SEMI-FINAL", "WIN", {
        method: "IPPON",
        duration: "00:14",
        technique: "Sukashi",
        score: "100 – 000",
        note: "After intense grip fighting during the opening seconds, I established my grip and forced my opponent into a false attack while he attempted to escape the position. The mistake created a perfect opportunity to counter and finish the match after only 14 seconds. The team won the semifinal 4–1.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 0, shidos: null },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: null },
        },
      }),
      createMatch("04", "Final", "WIN", {
        method: "IPPON",
        duration: "02:44",
        score: "110 – 000",
        technique: "De-Ashi-Barai & O-goshi",
        note: "My team was leading the final 2–1 when it was time for my fight. A victory would secure first place. During the second minute, I scored a magnificent De-Ashi-Barai that brought the commentators and crowd to life. Fifty seconds later, my opponent had no choice but to take more risks, creating the opening I needed to finish with O-Goshi and secure the gold medal for the team. The final team score was 3–2.",
        scores: {
          mine: { ippon: 1, wazaAri: 1, yuko: 0, shidos: null },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: null },
        },
      }),
    ],
    lessons: [
      {
        title: "TIME",
        text: "Despite my endurance and constant pressure, time became the deciding factor in my only loss. By the time I realized that I needed to attack more aggressively, it was already too late. I came close to forcing a third shido, but my experienced opponent managed the final moments and protected his lead.",
      },
      {
        title: "TEAM",
        text: "I was frustrated and angry after losing my second fight, but my teammates helped me recover my strength and focus. Their support allowed me to reset, return to the mat and contribute to winning the gold medal. I learned that in a team competition, one individual result never defines the entire journey—the team is always there to lift you back up.",
      },
    ],
    changes: [
      {
        before:
          "My mother had been visiting me during that period, but she was leaving on the morning of the competition. When I took her to the airport, I had to say goodbye without knowing when I would see her again. The emotion of that moment and the travelling left me tired, but I tried to keep those feelings outside the tatami and not allow them to affect my performance.",
        after:
          "The weather was terrible that day, and her flight was delayed. Immediately after winning the final, I called her without realizing that she was supposed to be in the air. She answered, and I managed to tell her that we had won. The moment I finished speaking, the plane began taking off. Before the connection disappeared, she had time to say only one sentence: “The flight was delayed just long enough for you to tell me the result.”",
      },
    ],
    progression: {
      eyebrow: "ACT 07 · PUTTING INTO PRACTICE",
      text: "This day taught me not to carry every emotion from life onto the tatami. I needed to remain calm and clear-headed enough to make decisions under pressure. I also learned that team competitions demand a different mentality: an individual loss does not end the journey when the team is still fighting, and it must never affect the matches that remain.",
    },
    navigation: {
      previous: { id: "super-copa-espana-barcelona-2026" },
      next: { id: "super-copa-espana-jaca-2026" },
    },
  },
  "super-copa-espana-jaca-2026": {
    id: "super-copa-espana-jaca-2026",
    status: "completed",
    chapter: "04",
    season: "2026",
    competition: "Super Copa de España Absolut",
    date: "30 · 05 · 2026",
    location: "Jaca, Spain",
    image:
      "./images/gallery/podiums/super_copa_de_espana_absolut_jaca_team_pic.jpg",
    medal: "bronze",
    placement: "Bronze · 3rd Place",
    category: "−90 KG",
    record: "4–1",
    totalMatTime: "04:55",
    ippons: "3",
    fastestWin: "00:19",
    competitors: "15",
    preparation: {
      story:
        "The Super Copa de España in Jaca was my second senior Super Copa. I was excited to test my level against another experienced and physically strong field of competitors. What followed became one of the most important learning experiences of my season.",
    },
    matches: [
      createMatch("01", "ROUND ONE", "WIN", {
        method: "IPPON",
        duration: "00:53",
        score: "100 – 000",
        technique: "Ne-Waza",
        note: "I started the match poorly because I did not understand my opponent’s style quickly enough. I recovered, adapted and secured my first victory in Ne-waza since moving to Barcelona, finishing the contest near the end of the opening minute.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 0, shidos: null },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: null },
        },
      }),
      createMatch("02", "QUARTER-FINAL", "LOSS", {
        method: "IPPON",
        duration: "01:47",
        score: "000 – 101",
        technique: "Okuri-Eri-Jime",
        note: "I was facing a former Spanish national team member who had won national titles across multiple age categories. His experience and technical level prevented me from establishing my usual performance. I made several mistakes, and he took advantage to finish the contest with Okuri-Eri-Jime.",
        scores: {
          mine: { ippon: 0, wazaAri: 0, yuko: 0, shidos: 1 },
          opponent: { ippon: 1, wazaAri: 0, yuko: 1, shidos: null },
        },
      }),
      createMatch("03", "REPECHAGE R1", "WIN", {
        method: "YUKO",
        duration: "00:19",
        score: "001 – 000",
        technique: "Ko-Soto-Gake",
        note: "I carried frustration from the quarterfinal onto the mat and wanted to recover the result too quickly. My opponent made a mistake while trying to escape my dominant grip, giving me the opportunity to attack with Ko-Soto-Gake and take the lead within the opening 19 seconds.",
        scores: {
          mine: { ippon: 0, wazaAri: 0, yuko: 1, shidos: null },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: null },
        },
      }),
      createMatch("04", "REPECHAGE R2", "WIN", {
        method: "IPPON",
        duration: "01:39",
        score: "100 – 000",
        technique: "Ko-Uchi-Gari",
        note: "After the previous victory, I regained control of my emotions and entered the match with a calmer mindset. The opening minute was defined by difficult grip fighting and positional exchanges. Once I established my dominant left grip, I used a feint that encouraged my opponent to attack with Ura-Nage. I was already positioned to counter and finished the match with Ko-Uchi-Gari.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 0, shidos: null },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: null },
        },
      }),
      createMatch("05", "BRONZE FINAL", "WIN", {
        method: "IPPON",
        duration: "00:22",
        technique: "Uchi-Mata",
        score: "100 – 000",
        note: "During the short break before the bronze medal match, I created a clear plan for facing another experienced opponent. I recovered my focus and entered the fight calm. My pressure forced a decisive mistake, creating the opening for a beautiful Uchi-Mata that secured the bronze medal after only 22 seconds.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 0, shidos: null },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: null },
        },
      }),
    ],
    lessons: [
      {
        title: "ANGER",
        text: "The anger I carried into the first repechage match could easily have produced another bad result. I wanted to recover from the loss too quickly, which made my decisions emotional and rushed. I learned that frustration must never be allowed to control the next fight when there are still matches left to win.",
      },
      {
        title: "RESET",
        text: "After the quarterfinal, I briefly lost both my focus and my desire to continue competing. If I had allowed that feeling to remain, I would have left Jaca with regret instead of a medal. A serious athlete must learn to reset after disappointment because the direction of the entire competition can still change.",
      },
      {
        title: "WARM-UP",
        text: "A poor warm-up affected my lower back, movement and performance throughout the day. I learned that preparation before the first contest is not a minor detail—it can influence every match that follows. Since Jaca, I have approached my competition warm-up with much greater control and purpose.",
      },
    ],
    changes: [
      {
        before:
          "When we arrived at the pavilion, I did not warm up properly. I began with movements that were too fast and uncontrolled, causing lower-back pain that remained with me throughout the competition. Until that day, I had underestimated how strongly a poor warm-up could affect the final result.",
        after:
          "I left Jaca happy to have won the bronze medal, but my quarterfinal performance continued to trouble me. It forced me to examine details that had previously seemed unimportant: the warm-up, emotional control and the ability to reset after a loss. I understood that each of those details could influence a result far more than I had realized.",
      },
    ],
    progression: {
      eyebrow: "ACT 07 · PUTTING INTO PRACTICE",
      text: "The next competition arrived quickly and returned me to the junior category. It gave me room to apply the lessons from Jaca, rebuild my confidence and experiment with techniques and movement that were much harder to test against experienced senior opponents.",
    },
    navigation: {
      previous: { id: "vila-salou-teams-2026" },
      next: { id: "copa-catalunya-juniors-2026" },
    },
  },
  "copa-catalunya-juniors-2026": {
    id: "copa-catalunya-juniors-2026",
    status: "completed",
    chapter: "05",
    season: "2026",
    competition: "Copa Catalunya Juniors",
    date: "06 · 06 · 2026",
    location: "Barcelona, Spain",
    image: "./images/gallery/podiums/copa_catalunya_juniors_podium_c.jpg",
    medal: "gold",
    placement: "Gold · 1st Place",
    category: "−90 KG",
    record: "5–0",
    totalMatTime: "04:06",
    ippons: "5",
    fastestWin: "00:14",
    competitors: "7",
    preparation: {
      story:
        "This was my first junior competition of the season. After already winning medals in the senior category, I stepped onto the mat with a completely different level of confidence. I wanted to compete freely, trust my movement and test techniques without being controlled by the fear of failure.",
    },
    matches: [
      createMatch("01", "ROUND ONE", "WIN", {
        method: "IPPON",
        duration: "00:53",
        score: "100 – 000",
        technique: "Harai-Tsurikomi-Ashi",
        note: "I entered the competition determined to experiment, improve and move differently from my previous events. I scored a Waza-ari with a beautiful foot technique before transitioning into groundwork and securing the opening victory with an Osaekomi.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 0, shidos: null },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: null },
        },
      }),
      createMatch("02", "ROUND TWO", "WIN", {
        method: "IPPON",
        duration: "00:35",
        score: "101 – 000",
        technique: "De-Ashi-Barai & Uchi-Mata",
        note: "I scored an early Yuko with De-Ashi-Barai. Immediately after the second Hajime, I maintained the momentum, attacked with Uchi-Mata and finished the contest after only 35 seconds.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 1, shidos: null },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: null },
        },
      }),
      createMatch("03", "ROUND THREE", "WIN", {
        method: "IPPON",
        duration: "00:52",
        score: "101 – 000",
        technique: "2X De-Ashi-Barai",
        note: "I scored an early Yuko with De-Ashi-Barai and continued creating opportunities through my footwork. Later in the contest, I attacked with the same technique again and converted it into a winning Ippon.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 1, shidos: null },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: null },
        },
      }),
      createMatch("04", "SEMI-FINAL", "WIN", {
        method: "IPPON",
        duration: "00:14",
        score: "100 – 000",
        technique: "De-Achi-Barai",
        note: "Fourteen seconds into the semifinal, another precise De-Ashi-Barai secured my fourth consecutive Ippon and a place in the final. The movement and timing I had been trying throughout the day were becoming completely natural.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 0, shidos: null },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: null },
        },
      }),
      createMatch("05", "FINAL", "WIN", {
        method: "IPPON",
        duration: "01:48",
        score: "100 – 000",
        technique: "Uchi-Mata-Gaeshi",
        note: "Almost two minutes into the final, my constant pressure forced my opponent into a rushed attack. I recognized the opportunity, countered with Uchi-Mata-Gaeshi and secured my first individual gold medal of the 2026 season.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 0, shidos: null },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: null },
        },
      }),
    ],
    lessons: [
      {
        title: "FOOTWORK",
        text: "Footwork had once been one of my strongest weapons, and this competition allowed me to rediscover it. Across five matches, my movement, timing and Ashi-waza created nearly every decisive opportunity. It reminded me how much of my judo could be built around controlling the space beneath my opponent.",
      },
      {
        title: "CONFIDENCE",
        text: "I was not simply moving and testing techniques—I believed in every decision I made. That confidence allowed me to attack without hesitation and created something more valuable than the gold medal: proof that I could trust my judo under pressure.",
      },
      {
        title: "TRUST",
        text: "I learned how to experiment without being controlled by fear. It was not because I believed every attack would succeed, but because I trusted myself to recover and respond when one failed. That freedom was something I had been trying to develop for a long time.",
      },
    ],
    changes: [
      {
        before:
          "When I arrived at the pavilion that morning, I had a powerful belief that no one would stop me from winning the gold medal. It was not because I considered myself the strongest or most experienced competitor. I had simply decided to free my mind, enjoy the competition and trust the momentum I had built.",
        after:
          "That mindset carried me through five victories and the gold medal, but it also gave me something that would matter far beyond this competition. I left with greater trust in my movement, sharper confidence in my decisions and the freedom to attempt techniques without fearing what would happen if they failed.",
      },
    ],
    progression: {
      eyebrow: "ACT 07 · PUTTING INTO PRACTICE",
      text: "The following competition was also in the junior category, giving me another opportunity to continue experimenting. I could carry forward the confidence, footwork and freedom I discovered here while testing them against a stronger national field.",
    },
    navigation: {
      previous: { id: "super-copa-espana-jaca-2026" },
      next: { id: "super-copa-espana-juniors-tortosa-2026" },
    },
  },
  "super-copa-espana-juniors-tortosa-2026": {
    id: "super-copa-espana-juniors-tortosa-2026",
    status: "completed",
    chapter: "06",
    season: "2026",
    competition: "Super Copa de España Juniors",
    date: "28 · 06 · 2026",
    location: "Tortosa, Spain",
    image:
      "./images/gallery/podiums/super_copa_de_espana_juniors_tortosa_podium_1_c.jpeg",
    medal: "gold",
    placement: "Gold · 1st Place",
    category: "−90 KG",
    record: "3–0",
    totalMatTime: "04:32",
    ippons: "3",
    fastestWin: "00:12",
    competitors: "10",
    preparation: {
      story:
        "This was my first junior Super Copa, and my mindset was stronger than ever. The confidence I had developed in my previous competition allowed me to trust my decisions, but a difficult night without enough sleep created a new challenge before I even reached the tatami.",
    },
    matches: [
      createMatch("01", "QUARTER-FINAL", "WIN", {
        method: "IPPON",
        duration: "02:12",
        score: "112 – 000",
        technique: "2X De-Ashi-Barai & O-Uchi-Gari & O-Uchi-Gaeshi",
        note: "I opened the contest by scoring two Yukos with foot techniques before adding a Waza-ari with O-Uchi-Gari. After two minutes, my opponent attempted O-Uchi-Gari while I held the stronger grip and position. The mistake gave me the opportunity to counter with O-Uchi-Gaeshi and finish the match by Ippon.",
        scores: {
          mine: { ippon: 1, wazaAri: 1, yuko: 2, shidos: null },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: null },
        },
      }),
      createMatch("02", "SEMI-FINAL", "WIN", {
        method: "IPPON",
        duration: "00:12",
        technique: "Sasae-Tsurikomi-Ashi",
        note: "After a demanding quarter-final, I trusted the confidence and willingness to take risks that I had developed at my previous competition. We established an even grip, but I committed to the attack without hesitation and scored a flawless Sasae-Tsurikomi-Ashi after only 12 seconds, securing my place in the final while saving valuable energy.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 0, shidos: null },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: null },
        },
      }),
      createMatch("03", "FINAL", "WIN", {
        method: "IPPON",
        duration: "01:35",
        score: "100 – 000",
        technique: "O-Soto-Gari",
        note: "The lunch break allowed me to recover my focus and strength before the final. I stepped onto the tatami calm, sharp and prepared. After a difficult opening minute of grip fighting, I established the position I needed and attacked with O-Soto-Gari, one of my favourite and strongest techniques to secure my place at the top of the podium.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 0, shidos: null },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: 1 },
        },
      }),
    ],
    lessons: [
      {
        title: "SLEEP",
        text: "The high temperature kept me awake during the night, and I then had to get up at five in the morning to travel to the pavilion. The lack of sleep affected my concentration and reaction time, contributing to a difficult and unfocused opening match. It showed me that proper sleep before a competition is part of performance, not something separate from it.",
      },
      {
        title: "RISK",
        text: "The confidence I had developed in the previous competition reduced my fear of failure. During the semifinal, we established an even grip, but I trusted myself enough to commit fully to the attack. Taking that calculated risk produced a flawless victory, saved energy and gave me more time to prepare for the final.",
      },
    ],
    changes: [
      {
        before:
          "Before the competition, I was worried about how the lack of sleep would affect my performance. I could not solve the problem that morning, but I was already thinking about what I needed to change to prevent it from happening again.",
        after:
          "Even after winning the gold medal, I continued thinking about how much better I might have performed with proper sleep. It taught me that details which appear small can have a major influence on competition day. That realization helped me begin building a more deliberate routine for the days before, during and after every event.",
      },
    ],
    progression: {
      eyebrow: "ACT 07 · PUTTING INTO PRACTICE",
      text: "The journey has only just begun. The confidence, calculated risk and preparation developed through these six chapters will now be tested at the next destination: one of the strongest senior events of the season, the Super Copa de España Absolut — Ciutat de Valencia.",
    },
    navigation: {
      previous: { id: "copa-catalunya-juniors-2026" },
      next: { id: "super-copa-espana-valencia-2026" },
    },
  },
  "super-copa-espana-valencia-2026": {
    id: "super-copa-espana-valencia-2026",
    status: "completed",
    chapter: "07",
    season: "2026",
    competition: "Super Copa de España Absolut",
    date: "16 · 08 · 2026",
    location: "Valencia, Spain",
    image:
      "./images/gallery/competitions/super_copa_de_espana_absolute_valencia_1.JPG",
    medal: "none",
    placement: "9th Place",
    category: "−90 KG",
    record: "0–2",
    totalMatTime: "04:35",
    ippons: "0",
    fastestWin: "—",
    competitors: "25",
    preparation: {
      story:
        "Preparation began at the beginning of July with a clear plan: gym in the morning and judo in the evening, twice a day throughout the month. Things did not unfold that way. By the middle of July, regular judo training had disappeared from my preparation. I continued working in the gym and developing my physical condition, but I arrived in Valencia after several weeks without training in a judogi. Multiple parts of my preparation fell below the standard this competition required. Those circumstances provide context, not excuses. It was still my responsibility to arrive ready—and I did not.",
    },
    matches: [
      createMatch("01", "ROUND TWO", "LOSS", {
        method: "IPPON",
        duration: "03:32",
        score: "000 – 100",
        technique: "Front Uchi-Mata",
        note: "I opened the competition against one of the strongest athletes in the −81 KG category, ranked No. 2 in the world at the time. Instead of cutting to his usual category, he competed at −90 KG in Valencia. He managed the contest intelligently. He took almost no unnecessary risks, controlled the distance and continually adapted his plan. I tried to close the space and establish my dominant left grip, but his experience kept me outside the position I wanted. During the final minute, I increased the pressure and began forcing him outside his comfort zone. It created several small opportunities, but I failed to convert them. In the final seconds, while crossing in to establish my grip, I left too much space between us. He recognized the opening immediately and finished the match with a beautiful front variation of Uchi-mata. I knew the attack was coming, but I could not recover my position in time to defend it. After the fight, he approached me and complimented both my performance and my physical strength. It did not erase the loss, but hearing that from an athlete of his level became one of the most meaningful moments of the competition. It reminded me that, despite the result, I was still moving in the right direction. ",
        scores: {
          mine: { ippon: 0, wazaAri: 1, yuko: 2, shidos: 1 },
          opponent: { ippon: 1, wazaAri: 0, yuko: 0, shidos: null },
        },
      }),
      createMatch("02", "REPECHAGE R1", "LOSS", {
        method: "WAZA-ARI",
        duration: "01:03",
        technique: "Tomoe-Nage",
        score: "000 – 010",
        note: "I entered the repechage still confident that I could fight my way back to the podium. My opponent repeatedly attacked with Tomoe-nage. After his third attempt, I adjusted by staying close and pulling him toward me, trying to remove the distance he needed to execute the technique. I believed I had brought him too close to attempt it successfully again. I was wrong. Because I believed the position was safe, I was not fully prepared to defend the next attack. He attempted Tomoe-nage for the fourth time, scored a Waza-ari and ended my competition.",
        scores: {
          mine: { ippon: 0, wazaAri: 0, yuko: 0, shidos: 1 },
          opponent: { ippon: 0, wazaAri: 1, yuko: 0, shidos: null },
        },
      }),
    ],
    lessons: [
      {
        title: "DISTRACTIONS",
        text: "This competition gave me many lessons, but the clearest was about distractions. Some of the disruptions surrounding my preparation could have been prevented, while others were outside my control. The real mistake was allowing them to fracture my focus and remove the competition from the centre of my routine. Preparation is not only the work completed in training. It is also the discipline to protect that work, preserve the routine and prevent everything surrounding it from pulling attention away from the goal",
      },
      {
        title: "MINDSET",
        text: "My mindset changed before Valencia. In the previous competitions, I stepped onto the tatami wanting to win. While building this website and looking back at six podiums from six competitions, I began to understand how much that record meant to me. The thought of losing the streak became frightening. Without realizing it, I stopped attacking the competition and started defending a statistic. My mindset changed from wanting to win to being afraid to lose. The result had already begun controlling me before the first Hajime. Valencia taught me that I cannot compete to protect what I have already achieved. I must compete to create what comes next.",
      },
    ],
    changes: [
      {
        before:
          "When I learned who I would face in my opening contest, I genuinely believed I could defeat him. That belief became even stronger after watching his first match. When I lost, I immediately redirected my focus toward the repechage. The opening result was gone, but I still believed I could fight my way back and reach the podium",
        after:
          "I left Valencia without winning a match. It was my weakest result since moving to Spain, and it ended both my winning streak and my run of six podiums from six competitions. The result was heartbreaking, but it also exposed more than another victory could have shown me. It revealed weaknesses in my preparation, focus, distance management, adaptability and competitive mindset. There was now far more to examine and therefore far more to improve. The compliment after my opening match did not change the result, but it changed how I understood it. An athlete competing at the highest level had recognized something in my performance and strength. That gave me confidence, while the fight itself gave me experience that I can carry into every competition that follows. This setback was significant, but I believe the comeback can become even greater. Valencia did not take away my direction. It made that direction clearer.",
      },
    ],
    progression: {
      eyebrow: "ACT 07 · PUTTING INTO PRACTICE",
      text: "Less than twenty days separate Valencia from the next competition in Binéfar. That is not enough time to rebuild everything, but it is enough time to respond: to correct the details, restore discipline and step onto the tatami wanting to win again. This comeback is personal.",
    },
    navigation: {
      previous: { id: "super-copa-espana-juniors-tortosa-2026" },
      next: { id: "super-copa-espana-junior-binefar-2026" },
    },
  },
  "super-copa-espana-junior-binefar-2026": {
    id: "super-copa-espana-junior-binefar-2026",
    status: "completed",
    chapter: "08",
    season: "2026",
    competition: "Super Copa De España Juniors",
    date: "05 · 09 · 2026",
    location: "Binéfar, Spain",
    image: "./images/gallery/podiums/copa_a_espana_juniors_binefar_podium.jpg",
    medal: "gold",
    placement: "Gold · 1st Place",
    category: "−90 KG",
    record: "2–0",
    totalMatTime: "01:23",
    ippons: "2",
    fastestWin: "00:31",
    competitors: "7",
    preparation: {
      story:
        "Valencia left me disappointed, but it also gave me direction. With fewer than three weeks before Binéfar, I focused on correcting the mistakes that had cost me, restoring my discipline and rebuilding the mindset I had lost: wanting to win instead of being afraid to lose. The preparation was short, so every training session needed a clear purpose. I did not try to forget Valencia, I used it.",
    },
    matches: [
      createMatch("01", "SEMI-FINAL", "WIN", {
        method: "IPPON",
        duration: "00:31",
        score: "100 – 000",
        technique: "O-Soto-Gari",
        note: "Only seven athletes made weight, and as the number one seed, I received a bye into the quarterfinal. My fight was scheduled as contest number 50, which meant waiting for roughly four hours before stepping onto the tatami. It was a long wait, but I maintained my focus and stayed prepared. I entered with a clear plan, found the opening quickly and finished the match with O-Soto-Gari after only 31 seconds.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 0, shidos: null },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: null },
        },
      }),
      createMatch("02", "FINAL", "WIN", {
        method: "IPPON",
        duration: "00:52",
        technique: "Drop Sode-Tsurikomi-Goshi",
        score: "100 – 000",
        note: "Another wait of approximately one hour followed before the final. This contest was difficult in a different way because I was facing a close friend and teammate. He took a risk in the opening seconds and immediately forced me outside my comfort zone. When he left a small opening, I recognized it and committed to Drop Sode-Tsurikomi-Goshi, scoring Ippon after 52 seconds and winning the gold medal. This result showed how quickly a setback can become a lesson. Never let a loss define you, and never let a victory control you.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 0, shidos: null },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: null },
        },
      }),
    ],
    lessons: [
      {
        title: "SETBACKS",
        text: "Setbacks are part of what makes this sport beautiful. They expose weaknesses, clarify the path forward and make every victory sweeter. Valencia gave me more to confront than another win might have. There are two possible outcomes: you win or you learn. What matters is refusing to let a loss define what comes next..",
      },
      {
        title: "RECOVER",
        text: "In Valencia, I competed while afraid of losing. In Binéfar, I returned to the tatami wanting to win and that mindset was stronger than before. The loss did not disappear; I changed what it meant. I turned it into direction, motivation and the beginning of the response I had promised myself.",
      },
      {
        title: "FOCUS",
        text: "Valencia showed me how distractions could fracture my preparation and competitive mindset. Before Binéfar, I removed the disturbances I could control and placed the competition back at the centre of my attention. Nothing around me is worthy of distracting me from the goals I have chosen.",
      },
    ],
    changes: [
      {
        before:
          "Once the draw was confirmed, I learned that only seven competitors had made weight. As the number one seed, I advanced directly into the semifinal, but my contest was number 50 in the schedule. I knew that maintaining my focus throughout the long wait would become the first challenge of the day.",
        after:
          "I maintained that focus throughout both waits and entered each fight with a clear plan. Both victories came within the opening minute. The final presented a different emotional challenge because I faced a close friend and teammate. Friendship had to remain outside the tatami during the contest, and everything that happened on the tatami had to remain there afterward.",
      },
    ],
    progression: {
      eyebrow: "ACT 07 · PUTTING INTO PRACTICE",
      text: "There is no time to celebrate or rest. In fewer than two weeks, I will compete again—this time at the senior Catalonia Championship in Badia, against some of the strongest athletes in Catalunya. Binéfar restored my momentum. The next test is whether I can carry the same focus into a stronger field.",
    },
    navigation: {
      previous: { id: "super-copa-espana-valencia-2026" },
      next: { id: "campeonat-de-catalunya-absolut-2026" },
    },
  },
  "campeonat-de-catalunya-absolut-2026": {
    id: "campeonat-de-catalunya-absolut-2026",
    status: "completed",
    chapter: "09",
    season: "2026",
    competition: "Campeonat de Catalunya",
    date: "19 · 09 · 2026",
    location: "Badia, Spain",
    image: "./images/gallery/competitions/campeonato_de_catalunya_final.JPG",
    medal: "silver",
    placement: "Silver · 2nd Place",
    category: "−90 KG",
    record: "2–1",
    totalMatTime: "05:42",
    ippons: "2",
    fastestWin: "00:50",
    competitors: "9",

    preparation: {
      story:
        "There were only two weeks between this competition and Binéfar, so I focused mainly on sharpening my tactics and techniques. I was the number one seed again and came in with a clear plan. This was also an important test before the junior Super Copa in Valencia, one of the biggest competitions of my season.",
    },

    matches: [
      createMatch("01", "QUARTER-FINAL", "WIN", {
        method: "IPPON",
        duration: "00:51",
        score: "100 – 000",
        technique: "De-Ashi-Barai",
        note: "The competition was split into two sessions, and my category was in the second. I waited almost three hours for weigh-in and then another hour for my first match. Once I stepped onto the mat, I followed my plan and scored with a well-timed De-Ashi-Barai in the opening minute.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 0, shidos: null },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: null },
        },
      }),

      createMatch("02", "SEMI-FINAL", "WIN", {
        method: "IPPON",
        duration: "00:50",
        score: "100 – 000",
        technique: "O-Goshi",
        note: "After a short wait, I entered the semifinal. My opponent established a strong grip, but neither of us was able to attack, and the referee gave us both a shido for passivity. When the match restarted, I stayed composed, found the opening and scored ippon with O-Goshi.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 0, shidos: 1 },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: 1 },
        },
      }),

      createMatch("03", "FINAL", "LOSS", {
        method: "YUKO",
        duration: "04:00",
        score: "001 – 003",
        technique: "De-Ashi-Barai",
        note: "In the final, I faced an opponent I had beaten in the Barcelona Super Copa semifinal. I started strongly and scored a yuko with De-Ashi-Barai, but I could not maintain the control I wanted. He scored twice to take the lead. In the final seconds, I increased the pressure and took a risk to try to turn the match around. He used that opening to score again. Losing the final hurt, but it also showed me what I need to improve.",
        scores: {
          mine: { ippon: 0, wazaAri: 0, yuko: 1, shidos: 0 },
          opponent: { ippon: 0, wazaAri: 0, yuko: 3, shidos: 1 },
        },
      }),
    ],

    lessons: [
      {
        title: "WEIGHT",
        text: "Since moving into the −90 kg category, my weight has not been consistent. At some competitions I have weighed only 85–86 kg; at others, I have had to cut 5–6 kg to make weight. I want to find a steadier place around 88–89 kg so I can prepare more consistently and feel stronger against opponents who may be heavier on competition day.",
      },
      {
        title: "PERSPECTIVE",
        text: "After the final, I was angry with myself. Gold has become my standard, and silver did not feel like enough. But when I thought about the person who arrived in Barcelona in February, I realized how much has changed. There was a time when winning even one match at a competition was difficult for me. Now I reach the podium regularly and leave disappointed because I believe I can win it all. I can keep aiming higher without forgetting how far I have already come.",
      },
    ],

    changes: [
      {
        before:
          "Being the number one seed gave me confidence, and I entered with a clear plan and one goal: gold. I felt ready, but a competition does not always follow the plan you bring into it.",
        after:
          "I left the final frustrated. Later, I took a step back and looked at the whole journey. I still want gold, and I will work for it, but this result cannot erase the progress I have made. Some things that feel normal in my life today were things I prayed for not so long ago. I do not want to forget that.",
      },
    ],

    progression: {
      eyebrow: "ACT 07 · PUTTING INTO PRACTICE",
      text: "In one week, I return to Valencia for the junior Super Copa. This competition gave me two quick wins, a difficult final and a clearer idea of what to work on. I will take the lesson, prepare properly and go there with the same goal: gold.",
    },

    navigation: {
      previous: { id: "super-copa-espana-junior-binefar-2026" },
      next: { id: "super-copa-espana-valencia-junior-2026" },
    },
  },
  "super-copa-espana-valencia-junior-2026": {
    id: "super-copa-espana-valencia-junior-2026",
    status: "completed",
    chapter: "10",
    season: "2026",
    competition: "Super Copa De España Juniors",
    date: "26 · 09 · 2026",
    location: "Valencia, Spain",
    image: "./images/gallery/podiums/super_copa_espana_valencia_juniors.jpg",
    medal: "bronze",
    placement: "Bronze · 3rd Place",
    category: "−90 KG",
    record: "3–1",
    totalMatTime: "04:27",
    ippons: "2",
    fastestWin: "00:51",
    competitors: "12",

    preparation: {
      story:
        "There were only a few days between the Catalonia Championship and this competition. It was not enough time to change everything, but I could recover, stay in shape and work on the small mistakes I had noticed. Overnight, the schedule changed and the −90 kg category was moved to the second session, starting at noon. I found out when I woke up.",
    },

    matches: [
      createMatch("01", "QUARTER-FINAL", "LOSS", {
        method: "IPPON",
        duration: "01:51",
        score: "000 – 101",
        technique: "Sumi-Gaeshi",
        note: "I was seeded third and waited about an hour after the second session began. I had watched my opponent's first fight and had a clear plan. For the opening minute, I was able to close down his opportunities, even though his height made him uncomfortable to fight. Then I lost my focus and stopped following the plan. He secured his grip and scored a yuko with Sumi-Gaeshi. I had a brief chance to defend in ne-waza, but I reacted too slowly. He established a hold-down and won the match.",
        scores: {
          mine: { ippon: 0, wazaAri: 0, yuko: 0, shidos: null },
          opponent: { ippon: 1, wazaAri: 0, yuko: 1, shidos: 1 },
        },
      }),

      createMatch("02", "REPECHAGE R1", "WIN", {
        method: "IPPON",
        duration: "00:51",
        score: "100 – 000",
        technique: "Sumi-Gaeshi",
        note: "The quarter-final was hard to accept, but I still had a chance to reach the podium. Early in the match, I got the grip I wanted and attacked with Uchi-Mata, which my opponent defended well. When I found the same grip again, I showed him Uchi-Mata, switched to Sumi-Gaeshi and finished the match in the first minute.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 0, shidos: 0 },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: 0 },
        },
      }),

      createMatch("03", "REPECHAGE R2", "WIN", {
        method: "YUKO",
        duration: "00:52",
        score: "001 – 000",
        technique: "De-Ashi-Barai",
        note: "After the first repechage win, I felt the anger from the loss beginning to settle. My next opponent kept moving backward and seemed to be waiting for me to follow. When we took similar sleeve grips, I pulled him toward me. As he resisted and moved back, I used De-Ashi-Barai to sweep him. The yuko decided the match and put me into the bronze fight.",
        scores: {
          mine: { ippon: 0, wazaAri: 0, yuko: 1, shidos: 0 },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: 0 },
        },
      }),

      createMatch("04", "BRONZE FINAL", "WIN", {
        method: "IPPON",
        duration: "00:53",
        score: "100 – 000",
        technique: "Seoi-Otoshi",
        note: "After a short break, I watched my opponent's previous fights and made a plan. I began with a foot attack that brought him to his knees and left an opening for Juji-Gatame. I came close to finishing it, but he escaped. I could see that he liked to push forward, so I waited for that movement. When he came toward me again, I committed to Seoi-Otoshi and won the bronze medal in the first minute.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 0, shidos: 0 },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: 0 },
        },
      }),
    ],

    lessons: [
      {
        title: "CONTROL",
        text: "In the past, an early loss could stay with me for the rest of the competition. This one hurt, and I was angry with myself. But I still had a path to the podium. I went to my bag, changed into my blue judogi and waited for the next fight. I did not suddenly feel better; I chose not to let that loss decide the matches that followed. Finding my focus again, while I was still upset, is something I am proud of.",
      },
    ],

    changes: [
      {
        before:
          "I came to Valencia aiming for gold. The late change to the schedule frustrated me because I had woken up early and expected to compete sooner. I settled into the wait, but in the quarter-final I lost focus for a moment, and the match was over before I could recover.",
        after:
          "I could not change the schedule or the result of that fight. I could decide what I did next. I was still disappointed, but I returned to the tatami with a clear mind and won three matches to take bronze. I wanted gold, yet I can also recognise how much it meant to keep going.",
      },
    ],

    progression: {
      eyebrow: "ACT 07 · PUTTING INTO PRACTICE",
      text: "Valencia has been a difficult place for me this year. In August, I lost my podium streak at the senior Super Copa. This time, I lost my unbeaten junior record, but I fought back to earn bronze. It was not the result I came for, though it moved me from number eight to number six in the junior ranking. Next is the senior Super Copa in Madrid. I have almost a month to prepare, work on what went wrong and carry forward the focus I found in those last three fights.",
    },

    navigation: {
      previous: { id: "campeonat-de-catalunya-absolut-2026" },
      next: { id: "copa-catalunya-2a-absolut-2026" },
    },
  },

  "copa-catalunya-2a-absolut-2026": {
    id: "copa-catalunya-2a-absolut-2026",
    status: "completed",
    chapter: "11",
    season: "2026",
    competition: "Copa Catalunya Absolut",
    date: "17 · 10 · 2026",
    location: "Badia, Spain",
    image: "./images/gallery/podiums/copa_catalunya_2_absolut.jpeg",
    medal: "gold",
    placement: "Gold · 1st Place",
    category: "−90 KG",
    record: "5–0",
    totalMatTime: "10:27",
    ippons: "4",
    fastestWin: "01:06",
    competitors: "8",

    preparation: {
      story:
        "I had three weeks between competitions to recover, work on the small details and put together a clear game plan. I wanted to arrive fresh, focused and ready to win gold.",
    },

    matches: [
      createMatch("01", "ROUND 1", "WIN", {
        method: "YUKO",
        duration: "04:17",
        score: "001 – 000",
        technique: "Uchi-Mata",
        note: "My first opponent was a former junior national team member, with strong dropping techniques such as kata-guruma, tomoe-nage and drop seoi-nage. I knew my usual approach could suit him, so I adjusted my game plan to limit those opportunities. It was a tactical fight, and I felt in control throughout. He entered golden score with two shidos and had to take more risks. When he attempted kata-guruma, I saw my opening and countered with uchi-mata to win by yuko.",
        scores: {
          mine: { ippon: 0, wazaAri: 0, yuko: 1, shidos: null },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: 2 },
        },
      }),

      createMatch("02", "ROUND 2", "WIN", {
        method: "IPPON",
        duration: "01:24",
        score: "100 – 001",
        technique: "Uchi-Mata",
        note: "My opponent started strongly, scoring yuko with sumi-gaeshi and holding me down for four seconds before I escaped. I was frustrated, but this time I stayed focused instead of rushing through my grips. My coach reminded me that there was still plenty of time, even though I wanted to finish quickly. I secured a good grip, and he received a shido for avoiding the exchange. When I established that grip again, I committed to uchi-mata and won by ippon in under 90 seconds.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 0, shidos: 0 },
          opponent: { ippon: 0, wazaAri: 0, yuko: 1, shidos: 1 },
        },
      }),

      createMatch("03", "ROUND 3", "WIN", {
        method: "IPPON",
        duration: "01:27",
        score: "101 – 000",
        technique: "Ko-Soto-Gake",
        note: "This opponent was physically very strong and kept looking for a deep grip on my back. As he reached for it, I noticed an opening at his leg. I committed to ko-soto-gake and finished the match by ippon.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 1, shidos: 0 },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: 0 },
        },
      }),

      createMatch("04", "SEMI-FINAL", "WIN", {
        method: "IPPON",
        duration: "02:13",
        score: "101 – 001",
        technique: "Ko-Uchi-Gari",
        note: "In the semi-final, I faced an opponent I had beaten three times before, so he knew my style well. He scored yuko in the opening seconds, but I kept applying pressure and felt my conditioning make a difference as the fight continued. When he attempted ura-nage, I countered with ko-uchi-gari and followed him into a hold-down to win the match.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 1, shidos: 1 },
          opponent: { ippon: 0, wazaAri: 0, yuko: 1, shidos: 1 },
        },
      }),

      createMatch("05", "FINAL", "WIN", {
        method: "IPPON",
        duration: "01:06",
        score: "100 – 000",
        technique: "Uchi-Mata Sukashi",
        note: "My opponent in the final was someone I had beaten twice before. He is strong, prefers deep grips and close exchanges, and usually starts aggressively. I focused on controlling his grips and keeping him from settling into his preferred position. When he attacked with uchi-mata, I countered with uchi-mata sukashi to win the match and the gold medal.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 0, shidos: 0 },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: 0 },
        },
      }),
    ],

    lessons: [
      {
        title: "MENTALITY",
        text: "In the past, falling behind could make my thoughts turn towards everything that might go wrong. This time, even when I was down in two fights, losing never crossed my mind. I stayed focused on what I needed to do next. That change meant much more to me than the result.",
      },
    ],

    changes: [
      {
        before:
          "I arrived with a clear game plan and the goal of winning gold. I trusted my preparation and knew I could win if I stayed focused and followed my plan.",
        after:
          "Not every fight followed the plan, and I had to make adjustments along the way. I stayed clear-headed, found other solutions and finished the day with gold.",
      },
    ],

    progression: {
      eyebrow: "ACT 07 · ADAPTING TO WIN",
      text: "The junior Catalunya Championship was only a week away. My focus was on recovering properly and refining the small details I wanted to carry into the next competition.",
    },

    navigation: {
      previous: { id: "super-copa-espana-valencia-junior-2026" },
      next: { id: "campeonat-de-catalunya-juniors-2026" },
    },
  },

  "campeonat-de-catalunya-juniors-2026": {
    id: "campeonat-de-catalunya-juniors-2026",
    status: "completed",
    chapter: "12",
    season: "2026",
    competition: "Campeonat de Catalunya",
    date: "24 · 10 · 2026",
    location: "Barcelona, Spain",
    image: "./images/gallery/podiums/campeonat_de_catalunya_juniors.jpeg",
    medal: "gold",
    placement: "Gold · 1st Place",
    category: "−90 KG",
    record: "3–0",
    totalMatTime: "03:37",
    ippons: "3",
    fastestWin: "00:45",
    competitors: "10",

    preparation: {
      story:
        "With only a week since the previous competition, recovery came first. I used the remaining sessions to sharpen my techniques and stay mentally ready. The goal was clear: win gold again and put some new ideas into practice.",
    },

    matches: [
      createMatch("01", "QUARTER-FINAL", "WIN", {
        method: "IPPON",
        duration: "01:51",
        score: "101 – 000",
        technique: "Harai-Goshi",
        note: "My opponent defended my attacks well. He was not creating many attacks of his own, but finding a way through his defence was frustrating. I kept increasing the pressure until I found the opening for a harai-goshi that I was really happy with, finishing the match by ippon.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 1, shidos: null },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: null },
        },
      }),

      createMatch("02", "SEMI-FINAL", "WIN", {
        method: "IPPON",
        duration: "01:01",
        score: "100 – 000",
        technique: "O-Goshi",
        note: "Before stepping onto the mat, I noticed my opponent's coach explaining how to defend against my grips. I decided to change my approach and began from a right-handed stance. That gave me more room to switch back to my left grip later. The adjustment worked, and I scored ippon with o-goshi just over a minute into the fight.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 0, shidos: 0 },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: 0 },
        },
      }),

      createMatch("03", "FINAL", "WIN", {
        method: "IPPON",
        duration: "00:45",
        score: "101 – 000",
        technique: "Juji-Gatame",
        note: "In the final, I faced the opponent who had beaten my friend earlier in the competition. I had watched his style and had a clear plan. Around 30 seconds in, I scored yuko with de-ashi-barai. As he landed, I still had control of his arm and saw the chance to move straight into juji-gatame. I took the opportunity and finished the match to win gold.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 1, shidos: 0 },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: 0 },
        },
      }),
    ],

    lessons: [
      {
        title: "NE-WAZA",
        text: "Since I moved here, my coach has kept pushing me to improve my groundwork. Five years ago, more than half of my competition wins came through juji-gatame, but I had spent less time training it since then and stopped using it as often. Finishing the final this way reminded me that it is still a strength I need to keep developing.",
      },
    ],

    changes: [
      {
        before:
          "The goal was simple: win gold and test some new ideas in competition.",
        after:
          "I left as Catalunya champion, with another gold medal and more confidence in the adjustments I had been working on.",
      },
    ],

    progression: {
      eyebrow: "ACT 07 · BUILDING MOMENTUM",
      text: "The next challenge is the junior Super Cup in Madrid. I have three weeks to recover, work on the mistakes I noticed and keep improving my tactics and techniques.",
    },

    navigation: {
      previous: { id: "copa-catalunya-2a-absolut-2026" },
      next: { id: "super-copa-espana-madrid-junior-2026" },
    },
  },

  "super-copa-espana-madrid-junior-2026": {
    id: "super-copa-espana-madrid-junior-2026",
    status: "completed",
    chapter: "13",
    season: "2026",
    competition: "Super Copa De España",
    date: "14 · 11 · 2026",
    location: "Madrid, Spain",
    image: "./images/gallery/competitions/super_copa_de_espana_madrid_semi.JPG",
    medal: "gold",
    placement: "Gold · 1st Place",
    category: "−90 KG",
    record: "4–0",
    totalMatTime: "11:44",
    ippons: "3",
    fastestWin: "01:45",
    competitors: "16",

    preparation: {
      story:
        "Preparing for Madrid meant more than training. I was travelling alone, and for almost a week I struggled to find accommodation near the venue. I wanted to stay close so I would not spend competition morning travelling across the city and using energy I needed on the tatami.",
    },

    matches: [
      createMatch("01", "ROUND 1", "WIN", {
        method: "IPPON",
        duration: "01:45",
        score: "111 – 001",
        technique: "Drop Seoi-Nage",
        note: "I was not fully focused in the opening seconds, and my opponent scored yuko with drop seoi-nage. My nose hit the tatami hard as I tried to defend. I was frustrated, but I stayed composed rather than rushing to throw him immediately. When he attacked with uchi-mata, I countered with uchi-mata-sukashi for waza-ari, then held him for five seconds to add a yuko. Soon afterwards, I found another opening and finished the fight with drop seoi-nage.",
        scores: {
          mine: { ippon: 1, wazaAri: 1, yuko: 1, shidos: 0 },
          opponent: { ippon: 0, wazaAri: 0, yuko: 1, shidos: 0 },
        },
      }),

      createMatch("02", "QUARTER-FINAL", "WIN", {
        method: "IPPON",
        duration: "01:51",
        score: "100 – 000",
        technique: "O-Soto-Gari",
        note: "After my first match, I stayed beside the tatami to watch my potential opponents. The athlete I would face was taller than me and also left-handed, so I made a plan to prevent him from establishing his deep grip. Once I secured the grips I wanted, he attempted o-soto-gari from a position that favoured me. I countered with o-soto-gari and won by ippon in under two minutes.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 0, shidos: 0 },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: 0 },
        },
      }),

      createMatch("03", "SEMI-FINAL", "WIN", {
        method: "IPPON",
        duration: "03:45",
        score: "100 – 000",
        technique: "Harai-Makikomi",
        note: "I faced an experienced opponent with national and international medals. His strength and low stance made him difficult to throw, so I stayed patient and kept working through my grips. As the fight went on, I could feel my endurance making a difference. In the closing stages, as he prepared another drop seoi-nage, I saw an opening for harai-makikomi and scored ippon.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 0, shidos: 1 },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: 0 },
        },
      }),
      createMatch("04", "FINAL", "WIN", {
        method: "YUKO",
        duration: "04:00",
        score: "001 – 000",
        technique: "Ko-Uchi-Gari",
        note: "In the final, I faced this year's Spanish junior silver medallist. He was taller and also left-handed, so controlling the grips was important. I kept applying pressure and could feel him tiring as the fight progressed. An o-goshi attack came just after the referee called mate, so it did not count. I stayed patient. With around 45 seconds remaining, he attempted ura-nage and I countered with ko-uchi-gari to score yuko. I then managed the remaining time, maintained control and held the lead without receiving another shido to win gold.",
        scores: {
          mine: { ippon: 0, wazaAri: 0, yuko: 1, shidos: 1 },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: 2 },
        },
      }),
    ],

    lessons: [
      {
        title: "ENDURANCE",
        text: "Endurance made a real difference in the semi-final and final. As the fights went on, I could maintain my pace while my opponents began to tire, especially in the gripping exchanges. That gave me time to think clearly, adapt and increase the pressure when an opening appeared. Over the last few months, it has become one of the strongest parts of my judo, and Madrid showed me how much it can influence a close fight.",
      },
      {
        title: "FOCUS",
        text: "The first fight showed me what still needs attention. I was not fully focused in the opening seconds and conceded a yuko. I recovered and won, but against another opponent that opening could have ended my competition. I want to understand why it takes me time to settle in and learn to bring the same focus to the first exchange that I find later in the day.",
      },
    ],

    changes: [
      {
        before:
          "Madrid tested me before I even stepped onto the tatami. Finding accommodation, travelling alone and figuring out the city’s transport took more effort than I expected. I managed to get everything done on time, and that experience gave me more confidence in handling competitions independently.",
        after:
          "I left Madrid satisfied with the gold medal, the way I fought and the experience of managing the trip myself. There is still plenty to improve, but this competition gave me clear evidence that I am moving forward.",
      },
    ],

    progression: {
      eyebrow: "ACT 07 · BUILDING MOMENTUM",
      text: "My next competition is the second junior round of the Copa Catalunya in Barcelona, only seven days after Madrid. The priority is to recover properly, keep the momentum and work on being fully focused from the first exchange.",
    },

    navigation: {
      previous: { id: "campeonat-de-catalunya-juniors-2026" },
      next: { id: "copa-catalunya-junior-2a-2026" },
    },
  },

  "copa-catalunya-junior-2a-2026": {
    id: "copa-catalunya-junior-2a-2026",
    status: "completed",
    chapter: "14",
    season: "2026",
    competition: "Copa Catalunya Junior 2a",
    date: "21 · 11 · 2026",
    location: "Barcelona, Spain",
    image: "./images/gallery/podiums/copa_catalunya_juniors_2a.jpeg",
    medal: "gold",
    placement: "Gold · 1st Place",
    category: "−90 KG",
    record: "4–0",
    totalMatTime: "09:42",
    ippons: "3",
    fastestWin: "01:15",
    competitors: "6",

    preparation: {
      story:
        "Only one week after the Madrid Super Cup, I returned to competition determined to finish the year with another gold medal and a strong performance. With little time between events, my preparation focused on recovery and refining the small details I had identified in Madrid.",
    },

    matches: [
      createMatch("01", "ROUND 1", "WIN", {
        method: "IPPON",
        duration: "01:15",
        score: "100 – 000",
        technique: "Ko-Soto-Gake",
        note: "I began patiently, controlling the exchanges rather than rushing to finish. Just over a minute into the contest, I allowed my opponent to establish his preferred grip, recognised the opening, and countered with Ko-Soto-Gake for ippon.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 0, shidos: 0 },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: 0 },
        },
      }),

      createMatch("02", "ROUND 2", "WIN", {
        method: "IPPON",
        duration: "02:01",
        score: "100 – 000",
        technique: "Harai-Makikomi",
        note: "My second opponent was the judoka I had beaten in the Catalunya Championship final. I knew how difficult his gripping and defensive style could be, so patience was important. After two minutes of grip fighting, his defence began to weaken. I secured the grip I wanted and finished with Harai-Makikomi for ippon.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 0, shidos: 0 },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: 0 },
        },
      }),

      createMatch("03", "SEMI-FINAL", "WIN", {
        method: "IPPON",
        duration: "02:10",
        score: "100 – 000",
        technique: "Sumi-Gaeshi",
        note: "In the semi-final, I faced a close friend and a strong opponent. Our familiarity with each other's judo made the contest tactically demanding, while the friendship added another emotional challenge. We both created opportunities during the opening two minutes, but I eventually secured the grip I needed and finished with Sumi-Gaeshi for ippon.",
        scores: {
          mine: { ippon: 1, wazaAri: 0, yuko: 0, shidos: 1 },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: 0 },
        },
      }),

      createMatch("04", "FINAL", "WIN", {
        method: "YUKO",
        duration: "04:00",
        score: "001 – 000",
        technique: "Ko-Soto-Gake",
        note: "With six competitors in the category, the competition format brought me back against my second-round opponent in the final. He started aggressively again, but I knew what to expect. I scored yuko with Ko-Soto-Gake around the first minute and protected the lead until the end. It secured the gold medal, although I knew I had been capable of a stronger performance.",
        scores: {
          mine: { ippon: 0, wazaAri: 0, yuko: 1, shidos: 1 },
          opponent: { ippon: 0, wazaAri: 0, yuko: 0, shidos: 1 },
        },
      }),
    ],

    lessons: [
      {
        title: "BEYOND THE GOLD",
        text: "Winning gold did not remove my disappointment with the final. I arrived convinced that I could win, but that confidence affected the urgency and intensity I brought to the competition. I fought cautiously throughout the day, and in the final I settled for protecting a lead rather than producing the performance I knew I could deliver. Compared with Madrid, the difference was clear. This was a reminder that I must judge my judo by the quality of the performance as well as the result.",
      },
      {
        title: "CONTROLLED AGGRESSION",
        text: "Whenever an opponent became aggressive, I responded by increasing my own aggression. That reaction did not always help me create opportunities or improve my control of the contest. I need to direct that intensity into purposeful gripping, movement, and attacks rather than simply matching my opponent's energy. With no confirmed competition date ahead, I have time to work on staying composed while maintaining the pressure and initiative I want in my judo.",
      },
    ],

    changes: [
      {
        before:
          "I trusted my technique, endurance, strength, and tactics so completely that I approached the event more like a training session than a competition. I expected to win gold, but I did not bring the same sense of urgency that had driven my performance in Madrid.",
        after:
          "The gold medal confirmed my ability, but the final exposed the cost of becoming too comfortable. Confidence must support my preparation and focus, never replace them. Every opponent deserves my full attention, and every contest demands that I be ready to perform from the opening exchange.",
      },
    ],

    progression: {
      eyebrow: "ACT 07 · FINISHING STRONG",
      text: "I closed my final competition of the year with a fourth consecutive gold medal. My record now stands at 44 wins from 52 contests, with 13 podium finishes in 14 competitions. I reached 11 finals and won eight of them. These results mark real progress, but this competition also made the next priorities clear: sharper focus, controlled aggression, and the discipline to turn confidence into consistent performance. With the next competition date still unconfirmed, I will use this period to recover, refine my technique and tactics, and continue building my strength and endurance.",
    },

    navigation: {
      previous: { id: "super-copa-espana-madrid-junior-2026" },
      next: null,
    },
  },
};
