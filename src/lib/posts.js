// Blog posts for My-Team Sports.
// To add a post: copy an object below and edit it. `body` is an array of blocks:
//   { h2: "Heading" } | { h3: "Subheading" } | { p: "Paragraph text" }
//   { ul: ["item", ...] } | { ol: ["step", ...] }
//   { table: { headers: ["A","B"], rows: [["1","2"], ...] } }
//   { download: { href: "/downloads/file.pdf", label: "...", note: "..." } }
// Optional post fields: `related` (array of { href, label, note }) and
// `faqs` (array of { q, a }) — faqs also emit FAQ rich-result schema automatically.
// Newest posts show first automatically (sorted by `date`).

export const posts = [
  {
    "slug": "softball-tryout-evaluation-form",
    "title": "Softball Tryout Evaluation Form (Free Printable PDF)",
    "description": "Free printable softball tryout evaluation form, 2 pages: eight skills on a 1–5 scale with what to watch for, timed runs, a windmill pitching and catching section, a roster/bubble/develop call, and a summary grid for the whole tryout.",
    "excerpt": "One player per page, eight skills, the same scale for every evaluator, a separate box for pitchers and catchers, and a grid on page 2 that turns the pile of forms into a roster.",
    "tag": "Softball",
    "date": "2026-12-24",
    "readingTime": "5 min read",
    "keywords": [
      "softball tryout evaluation form",
      "softball tryout evaluation sheet",
      "softball tryout form pdf",
      "fastpitch tryout evaluation form",
      "softball player evaluation form",
      "softball tryout rubric"
    ],
    "body": [
      {
        "p": "A softball tryout goes wrong in one of two ways: the evaluators watch different things, or they remember the last girl who hit a ball hard and forget everyone else. A form fixes both. This one is built for softball rather than borrowed from baseball: bunting and slapping have their own row, pitchers are rated on the windmill, and speed is written down as a time instead of an impression."
      },
      {
        "download": {
          "href": "/downloads/softball-tryout-evaluation.pdf",
          "label": "Softball Tryout Evaluation Form (printable PDF, 2 pages)",
          "note": "Page 1: one player, eight skills rated 1–5 with a watch-for note, home-to-first and home-to-home times, a pitchers box and a catchers box, total out of 40 and a roster / bubble / develop call. Page 2: summary grid for 26 players. Free, no email required."
        }
      },
      {
        "h2": "The eight skills and what to watch"
      },
      {
        "table": {
          "headers": [
            "Skill",
            "Watch for",
            "Don't be fooled by"
          ],
          "rows": [
            [
              "Fielding grounders",
              "Feet move first, glove out front, clean transfer",
              "A clean pick on a ball hit right at her"
            ],
            [
              "Fielding fly balls",
              "First step back, catches it above the eyes, calls for it",
              "Camping under an easy one"
            ],
            [
              "Throwing",
              "Footwork and accuracy",
              "Arm strength with no idea where it is going"
            ],
            [
              "Hitting",
              "Balance, a level barrel, hard contact on strikes",
              "One long fly ball in ten swings"
            ],
            [
              "Bunting / slapping",
              "Gets it down; slappers keep their feet moving through contact",
              "Speed alone"
            ],
            [
              "Speed & baserunning",
              "The stopwatch, and the turn at first",
              "How fast she looks"
            ],
            [
              "Game sense",
              "Knows the play before the pitch, backs up, talks",
              "Being the loudest"
            ],
            [
              "Attitude & effort",
              "Hustles between stations, takes a correction and uses it",
              "Being the best player there"
            ]
          ]
        }
      },
      {
        "h2": "Rate the skill, not the result"
      },
      {
        "p": "A girl who takes a balanced swing and lines out has shown you more than one who bloops a single off the end of the bat. Tell every evaluator the same thing before the first station: score what the player did, on the full 1–5 scale. If everyone is a 3 or a 4 the form cannot sort anybody. Two evaluators scoring alone and comparing afterwards will disagree on a few players, and those few are exactly the ones worth a second look."
      },
      {
        "h2": "Pitchers and catchers get their own box"
      },
      {
        "p": "A pitcher changes a softball team more than any other single player, so she should not be buried in a throwing score. The pitchers box asks for speed, strikes out of ten, which pitches she actually throws, and a mechanics and composure rating. The catchers box asks for pop time to second, blocking, receiving, and the question that matters most at young ages: does she want to be back there? Leave both boxes blank for everyone else."
      },
      {
        "h2": "From forms to a roster"
      },
      {
        "p": "Copy each player's eight numbers and her home-to-first time onto the grid on page 2, total them, and sort. Make the easy calls first, the top group and the clear cuts, and write R, B or D in the last column. The bubble is decided by the notes column and the scrimmage, which shows the things stations cannot: what she does after an error, whether she backs up a base nobody told her to. Keep every form. The call to a parent goes better with eight numbers and a sentence in front of you."
      },
      {
        "p": "Once the roster is picked, it needs a home. In My-Team Sports you paste the names in once and the team has its own site: schedule with RSVPs, lineups, a live score parents can follow from work, and season stats that add themselves up."
      }
    ],
    "related": [
      {
        "href": "/blog/baseball-tryout-plan-template",
        "label": "Tryout Plan",
        "note": "The two-hour schedule these forms fit into"
      },
      {
        "href": "/blog/softball-depth-chart-template",
        "label": "Softball Depth Chart",
        "note": "Where everyone plays once the roster is set"
      },
      {
        "href": "/blog/softball-practice-plan-template",
        "label": "Softball Practice Plan",
        "note": "A 90-minute practice for week one"
      },
      {
        "href": "/blog/baseball-tryout-evaluation-form",
        "label": "Baseball Tryout Evaluation Form",
        "note": "The baseball version"
      }
    ],
    "faqs": [
      {
        "q": "What should a softball tryout evaluation form include?",
        "a": "Fielding grounders, fielding fly balls, throwing, hitting, bunting or slapping, speed, game sense and attitude, each on the same 1–5 scale, plus timed runs and a separate section for pitchers and catchers. A total and a roster, bubble or develop call finish the page."
      },
      {
        "q": "How do you evaluate softball pitchers at a tryout?",
        "a": "Separately from the fielders. Have each pitcher throw about fifteen pitches to a catcher: count strikes out of ten, note the pitches she really commands, and rate whether her motion repeats. Composure after a wild one tells you as much as speed."
      },
      {
        "q": "How many evaluators do you need?",
        "a": "Two per station if you can manage it, scoring alone and comparing afterwards. One evaluator per station works if the same person scores every player at that station, so the scale stays the same."
      },
      {
        "q": "Should players be numbered at a softball tryout?",
        "a": "Yes. Give each player a number at check-in and have evaluators write numbers, not names. It keeps last year's reputation and the coach's daughter out of the scoring until the forms are in."
      }
    ]
  },
  {
    "slug": "softball-practice-plan-template",
    "title": "Softball Practice Plan Template (Free Printable PDF)",
    "description": "Free printable softball practice plan, 2 pages: a filled-in 90-minute practice with warm-up and throwing, defense by position, three hitting stations with bunts and slaps, team defense, baserunning and a competition, plus a blank version.",
    "excerpt": "Ninety minutes with nobody standing in a line: throwing, defense by position, three hitting stations, team defense, baserunning, and something they compete in. Pitchers and catchers work alongside.",
    "tag": "Softball",
    "date": "2026-12-24",
    "readingTime": "5 min read",
    "keywords": [
      "softball practice plan template",
      "softball practice plan pdf",
      "youth softball practice plan",
      "fastpitch practice plan",
      "90 minute softball practice plan",
      "softball practice schedule template"
    ],
    "body": [
      {
        "p": "The slowest thing in youth softball is a line of eleven girls waiting for one ground ball. A practice plan exists to remove that line. This template splits ninety minutes into seven blocks, puts the team in three groups for hitting, and pulls pitchers and catchers out to do their own work while everyone else swings. Page 1 is filled in so you can run it tonight; page 2 is the same frame, blank."
      },
      {
        "download": {
          "href": "/downloads/softball-practice-plan.pdf",
          "label": "Softball Practice Plan Template (printable PDF, 2 pages)",
          "note": "Page 1: a complete 90-minute plan with times, a three-station hitting rotation, a pitchers and catchers box, groups and equipment. Page 2: the blank version with a line for the week's focus. Free, no email required."
        }
      },
      {
        "h2": "The 90 minutes, block by block"
      },
      {
        "table": {
          "headers": [
            "Time",
            "Block",
            "What it looks like"
          ],
          "rows": [
            [
              "0:00",
              "Warm-up and throwing (10)",
              "Jog, band work, wrist flicks, one-knee throws, step back every five clean catches"
            ],
            [
              "0:10",
              "Defense by position (15)",
              "Infield takes grounders and feeds; outfield works drop steps and crow-hop throws"
            ],
            [
              "0:25",
              "Hitting stations (30)",
              "Three groups, ten minutes each: tee and front toss, live or machine, bunts and slaps"
            ],
            [
              "0:55",
              "Team defense (15)",
              "Bunt coverage, first-and-third, cutoffs, with live runners"
            ],
            [
              "1:10",
              "Baserunning (10)",
              "Leaving on release, reading the ball in the dirt, tag-ups"
            ],
            [
              "1:20",
              "Compete (8)",
              "21 outs, a situational scrimmage or a relay, and keep score"
            ],
            [
              "1:28",
              "Wrap-up (2)",
              "One thing done well, one to fix, when and where next"
            ]
          ]
        }
      },
      {
        "h2": "Why bunts and slaps get their own station"
      },
      {
        "p": "The short game wins more youth softball games than the long ball, and it is the first thing dropped when practice runs late. Giving it a station guarantees every player bunts every week. Right-handed hitters work on sacrifice bunts and bunting for a hit; your left-handed and fastest players get slap reps. Ten minutes a week is enough to make it a weapon by midseason."
      },
      {
        "h2": "Pitchers and catchers work alongside"
      },
      {
        "p": "Pull your pitchers and catchers during the hitting block and let them hit last. Write the pitch count on the plan before practice so it is a decision and not an accident, and give each pitcher one thing to work on: location, a change-up, spin. A bullpen with a purpose is twenty minutes; one without is forty and a sore arm."
      },
      {
        "h2": "Write down who struggled"
      },
      {
        "p": "The last section of the sheet is the most useful one: who struggled with what. Three lines after practice, while it is fresh, and next week's plan writes itself. If the same name shows up in the same row three weeks running, that is a conversation, not a drill."
      },
      {
        "p": "If you would rather not start from a blank page each week, the AI assistant coach in My-Team Sports (the Coach add-on) writes a practice plan from your own games, and the plan lives on the team site next to the roster and schedule."
      }
    ],
    "related": [
      {
        "href": "/blog/softball-depth-chart-template",
        "label": "Softball Depth Chart",
        "note": "Who plays where, two deep"
      },
      {
        "href": "/blog/softball-lineup-card-template",
        "label": "Softball Lineup Card",
        "note": "Batting order and positions by inning"
      },
      {
        "href": "/blog/softball-stat-sheet-template",
        "label": "Softball Stat Sheet",
        "note": "Track what practice is fixing"
      },
      {
        "href": "/blog/youth-baseball-practice-plan",
        "label": "Baseball Practice Plan",
        "note": "The baseball version"
      }
    ],
    "faqs": [
      {
        "q": "How long should a youth softball practice be?",
        "a": "Sixty minutes for 8U, seventy-five to ninety for 10U and 12U, and up to two hours for older travel teams. Past ninety minutes with younger players you are supervising, not coaching."
      },
      {
        "q": "How do you keep players from standing around at softball practice?",
        "a": "Small groups and stations. Three groups of four at three hitting stations gives every player ten minutes of swings with no line. Split infield and outfield for defense, and make any line longer than three players into two lines."
      },
      {
        "q": "What should every softball practice include?",
        "a": "Throwing, ground balls and fly balls, hitting, the short game, one team-defense situation, baserunning, and something competitive at the end. If time is short, shorten the blocks rather than dropping one."
      },
      {
        "q": "How much should pitchers throw in practice?",
        "a": "Decide the number before practice and write it on the plan. It depends on age and on how much she pitched that week; the point is that it is planned and counted."
      }
    ]
  },
  {
    "slug": "softball-depth-chart-template",
    "title": "Softball Depth Chart Template (Free Printable PDF)",
    "description": "Free printable softball depth chart, 2 pages: a field diagram with every position two and three deep, the pitching staff, DP/FLEX, courtesy runners and bench roles, plus a table version with the batting order.",
    "excerpt": "Every position on the field with room for a second and third option, the circle, the DP and FLEX, and the bench roles nobody writes down. Page 2 is the same chart as a table.",
    "tag": "Softball",
    "date": "2026-12-24",
    "readingTime": "4 min read",
    "keywords": [
      "softball depth chart template",
      "softball depth chart pdf",
      "printable softball depth chart",
      "fastpitch depth chart",
      "softball position chart",
      "softball roster depth chart"
    ],
    "body": [
      {
        "p": "A depth chart answers one question before it gets asked in the third inning: if she can't go, who can? In softball the answer has more parts than in most sports, because the lineup has a DP and a FLEX, the pitcher and catcher get courtesy runners, and one player in the circle decides most games. This chart puts all of it on one field diagram."
      },
      {
        "download": {
          "href": "/downloads/softball-depth-chart.pdf",
          "label": "Softball Depth Chart Template (printable PDF, 2 pages)",
          "note": "Page 1: field diagram with a three-line box at all nine positions, pitching staff, DP/FLEX, bench roles, ten-fielder spots for slowpitch, utility players. Page 2: table version with a 12-spot batting order and a pitching staff table. Free, no email required."
        }
      },
      {
        "h2": "Fill in the circle and the plate first"
      },
      {
        "p": "Pitcher and catcher are the two positions where a backup with no game innings is not really a backup. Write your second pitcher and second catcher in before anything else, and if either line is empty, that is your first job this month: find the innings to develop one. The staff box asks for each pitcher's best pitch and innings so the next start is a decision made with information."
      },
      {
        "h2": "DP and FLEX, in one paragraph"
      },
      {
        "p": "The designated player bats for one defender, the FLEX, who plays the field and is listed tenth. The DP can also play defense, and the FLEX can bat only in the DP's spot. Used well it gets your best bat and your best glove in the same game. The chart has a line for each and one for your next DP option, because the first one will be unavailable on the day you need her. Check your league's version of the rule; it varies."
      },
      {
        "h2": "The bench roles nobody writes down"
      },
      {
        "ul": [
          "Pinch hitter: who you want up with the tying run on third",
          "Pinch runner and courtesy runners for the pitcher and catcher",
          "Your best bunter or slapper off the bench",
          "For slowpitch and ten-fielder leagues: the rover and fourth outfielder"
        ]
      },
      {
        "p": "Players handle sitting better when they have a job. Telling a girl she is the first runner off the bench is different from telling her she is not starting."
      },
      {
        "h2": "Keep it honest"
      },
      {
        "p": "Write a second option in pen only after she has played the position in a game. Update the chart after every tournament; one that is a month old is a guess. The section for players who are one good week from moving up is there so the chart shows where the roster is going, not only where it is."
      },
      {
        "p": "In My-Team Sports the roster lives on your team's site with positions on every player card, and lineups for each game sit next to the schedule, so the depth chart stops being a sheet only you have seen."
      }
    ],
    "related": [
      {
        "href": "/blog/softball-lineup-card-template",
        "label": "Softball Lineup Card",
        "note": "Turn the chart into a batting order"
      },
      {
        "href": "/blog/softball-tryout-evaluation-form",
        "label": "Softball Tryout Evaluation Form",
        "note": "Where the first chart comes from"
      },
      {
        "href": "/blog/softball-game-plan-template",
        "label": "Softball Game Plan",
        "note": "Pitching plan, signs and subs for one game"
      },
      {
        "href": "/blog/baseball-depth-chart-template",
        "label": "Baseball Depth Chart",
        "note": "The baseball version"
      }
    ],
    "faqs": [
      {
        "q": "How do you make a softball depth chart?",
        "a": "List all nine positions and write a starter, a second option and a third for each, starting with pitcher and catcher. Add the DP and FLEX, your courtesy runners and bench roles. Only count a player as an option if she has played the position in a game."
      },
      {
        "q": "How many pitchers does a youth softball team need?",
        "a": "At least two who can throw strikes in a game, and three for tournament weekends. One pitcher carrying a team is the most common way a season ends early."
      },
      {
        "q": "What is the difference between the DP and the FLEX?",
        "a": "The DP is in the batting order in place of the FLEX. The FLEX plays defense and is listed in the tenth spot. The DP may also play defense, and the FLEX may bat only in the DP's spot in the order. Leagues differ on the details."
      }
    ]
  },
  {
    "slug": "baseball-stat-sheet-template",
    "title": "Baseball Stat Sheet Template (Free Printable PDF)",
    "description": "Free printable baseball stat sheet, 2 pages: a game sheet with a batting line for 14 hitters, a pitching line, score by inning and errors, plus a season totals page with the formulas for batting average, on-base percentage and ERA.",
    "excerpt": "One game on page 1, the season on page 2, and the formulas printed on the sheet so the parent keeping stats does not have to look up what counts as an at-bat.",
    "tag": "Baseball",
    "date": "2026-12-24",
    "readingTime": "5 min read",
    "keywords": [
      "baseball stat sheet template",
      "baseball stat sheet pdf",
      "printable baseball stat sheet",
      "baseball stats tracker",
      "youth baseball stat sheet",
      "how to keep baseball stats"
    ],
    "body": [
      {
        "p": "A score sheet records what happened on every pitch. A stat sheet is the short version: one line per hitter, one per pitcher, totaled at the end. It is the right tool when you want batting averages and on-base percentages at the end of the season and do not have someone who can keep a full book. This template is a game page and a season page, with the formulas printed where you need them."
      },
      {
        "download": {
          "href": "/downloads/baseball-stat-sheet.pdf",
          "label": "Baseball Stat Sheet Template (printable PDF, 2 pages)",
          "note": "Page 1: batting lines for 14 players (AB, R, H, 2B, 3B, HR, RBI, BB, SO, HBP, SF, SB) with team totals, a pitching table, score by inning with R-H-E. Page 2: season batting and pitching totals with AVG, OBP and ERA columns and the formulas. Free, no email required."
        }
      },
      {
        "h2": "What each column means"
      },
      {
        "table": {
          "headers": [
            "Column",
            "Counts",
            "Does not count"
          ],
          "rows": [
            [
              "AB (at-bats)",
              "Hits, outs, reaching on an error or fielder's choice",
              "Walks, hit by pitch, sacrifices"
            ],
            [
              "H (hits)",
              "Reaching safely on a batted ball",
              "Errors and fielder's choices"
            ],
            [
              "RBI",
              "Runs that score because of the batter",
              "Runs on an error or a double play"
            ],
            [
              "BB / HBP",
              "Walks and hit-by-pitches, tracked apart",
              "—"
            ],
            [
              "SB",
              "A base taken on the pitcher or catcher",
              "Advancing on a wild pitch or passed ball"
            ],
            [
              "ER (earned runs)",
              "Runs that score without help from an error",
              "Runs after an error should have ended the inning"
            ]
          ]
        }
      },
      {
        "h2": "The three numbers worth sharing"
      },
      {
        "p": "Batting average is hits divided by at-bats. On-base percentage is hits plus walks plus hit-by-pitches, divided by at-bats plus walks plus hit-by-pitches plus sacrifice flies. For young hitters on-base percentage is the better number: it rewards the player who takes a walk, which is the skill you are trying to teach. For pitchers, strikeouts divided by walks tells you more than ERA, which depends on the defense behind them."
      },
      {
        "h2": "ERA depends on your game length"
      },
      {
        "p": "Earned run average is earned runs times the number of innings in a regulation game, divided by innings pitched. That multiplier is 6 for most Little League divisions, 7 for high school and 9 for the pros. Pick the one that matches your league and use it all season."
      },
      {
        "h2": "Who should keep it"
      },
      {
        "p": "One parent, in the stands, the same one each game if you can. Tally during the game and total afterwards. Under about ten at-bats an average is a rumor, so hold off on posting numbers until a few weeks in, and lead with the ones that reward effort."
      },
      {
        "p": "If adding up fourteen lines every week gets old, the Scorekeeper in My-Team Sports does it for you: score the game on your phone, parents follow it live, and season totals and averages build themselves on your team's site."
      }
    ],
    "related": [
      {
        "href": "/blog/baseball-score-sheet-template",
        "label": "Baseball Score Sheet",
        "note": "The full scorebook page"
      },
      {
        "href": "/blog/baseball-scorekeeping-app",
        "label": "Baseball Scorekeeping App",
        "note": "Score on your phone, stats add themselves"
      },
      {
        "href": "/blog/baseball-pitch-count-tracker-template",
        "label": "Pitch Count Tracker",
        "note": "Counts and rest days"
      },
      {
        "href": "/blog/baseball-lineup-card-template",
        "label": "Baseball Lineup Card",
        "note": "Batting order and positions"
      }
    ],
    "faqs": [
      {
        "q": "How do you calculate batting average?",
        "a": "Hits divided by at-bats. At-bats do not include walks, hit-by-pitches or sacrifices. Eight hits in 25 at-bats is .320."
      },
      {
        "q": "What is the difference between a stat sheet and a score sheet?",
        "a": "A score sheet records every plate appearance as it happens, play by play. A stat sheet is a summary: one line of totals per player for the game. A score sheet can produce a stat sheet, not the other way round."
      },
      {
        "q": "How do you calculate ERA in youth baseball?",
        "a": "Earned runs times the innings in a regulation game for your league (6, 7 or 9), divided by innings pitched. Four earned runs over 12 innings in a six-inning league is a 2.00 ERA."
      },
      {
        "q": "What stats matter most for young players?",
        "a": "On-base percentage for hitters and strikeout-to-walk ratio for pitchers. Both reward the things a young player controls: swinging at strikes and throwing them."
      }
    ]
  },
  {
    "slug": "softball-stat-sheet-template",
    "title": "Softball Stat Sheet Template (Free Printable PDF)",
    "description": "Free printable softball stat sheet, 2 pages: a game sheet with batting lines for 14 players including sacrifices and stolen bases, a pitching line, score by inning with tiebreaker columns, plus season totals with the formulas.",
    "excerpt": "A game page and a season page built for softball: a sacrifice column for the short game, tiebreaker innings on the line score, and ERA on a seven-inning game.",
    "tag": "Softball",
    "date": "2026-12-24",
    "readingTime": "5 min read",
    "keywords": [
      "softball stat sheet template",
      "softball stat sheet pdf",
      "printable softball stat sheet",
      "softball stats tracker",
      "fastpitch stat sheet",
      "how to keep softball stats"
    ],
    "body": [
      {
        "p": "Most softball stat sheets are baseball sheets with the title changed. The differences are small but they matter when the numbers get added up: sacrifice bunts happen every game and must not count as at-bats, extra innings are often tiebreaker innings, and ERA is figured on seven innings. This sheet has those built in."
      },
      {
        "download": {
          "href": "/downloads/softball-stat-sheet.pdf",
          "label": "Softball Stat Sheet Template (printable PDF, 2 pages)",
          "note": "Page 1: batting lines for 14 players (AB, R, H, 2B, 3B, HR, RBI, BB, SO, HBP, SAC, SB) with team totals, a pitching table, score by inning with two tiebreaker columns. Page 2: season batting and pitching totals with AVG, OBP and ERA columns and the formulas. Free, no email required."
        }
      },
      {
        "h2": "Scoring the short game"
      },
      {
        "p": "A sacrifice bunt that moves a runner is not an at-bat; mark it in the SAC column. A bunt or slap for a hit is a hit and an at-bat like any other. A slapper who reaches because the third baseman rushed the throw into the dugout reached on an error: an at-bat, no hit. Getting these three right is most of what separates a softball batting average you can trust from one you cannot."
      },
      {
        "h2": "Tiebreaker innings"
      },
      {
        "p": "Many leagues start extra innings with a runner on second base. The line score has two columns marked TB for those innings. That placed runner is not charged to the pitcher as an earned run if she scores, so circle her on the sheet."
      },
      {
        "h2": "The formulas, for softball"
      },
      {
        "ul": [
          "Batting average = hits ÷ at-bats",
          "On-base percentage = (hits + walks + hit by pitch) ÷ (at-bats + walks + hit by pitch + sacrifice flies)",
          "ERA = earned runs × 7 ÷ innings pitched",
          "WHIP = (walks + hits) ÷ innings pitched",
          "Strikeouts ÷ walks: the fastest read on a young pitcher"
        ]
      },
      {
        "h2": "What to do with the numbers"
      },
      {
        "p": "Use them to make decisions, and share the ones that teach. On-base percentage tells you who should hit at the top of the order. Stolen bases and sacrifices tell you who can run your short game. Walks per inning tells you which pitcher needs strikes more than speed. Post team totals freely; be careful with individual averages for the youngest ages, where ten at-bats is a small sample and a public ranking helps nobody."
      },
      {
        "p": "In My-Team Sports the Scorekeeper handles fastpitch and slowpitch: score from the bench on your phone, families watch live, and the season totals and averages add themselves up on your team's site."
      }
    ],
    "related": [
      {
        "href": "/blog/softball-score-sheet-template",
        "label": "Softball Score Sheet",
        "note": "The full scorebook page"
      },
      {
        "href": "/blog/softball-scorekeeping-app",
        "label": "Softball Scorekeeping App",
        "note": "Score on your phone, parents watch live"
      },
      {
        "href": "/blog/softball-lineup-card-template",
        "label": "Softball Lineup Card",
        "note": "Batting order with DP/FLEX"
      },
      {
        "href": "/blog/baseball-stat-sheet-template",
        "label": "Baseball Stat Sheet",
        "note": "The baseball version"
      }
    ],
    "faqs": [
      {
        "q": "How do you keep stats for softball?",
        "a": "One line per batter per game: at-bats, runs, hits, extra-base hits, RBI, walks, strikeouts, hit by pitch, sacrifices and stolen bases. One line per pitcher: innings, hits, runs, earned runs, walks and strikeouts. Add each game's line to the season page."
      },
      {
        "q": "Does a sacrifice bunt count as an at-bat in softball?",
        "a": "No. A successful sacrifice bunt is recorded as a sacrifice and does not count as an at-bat, so it does not lower the batter's average."
      },
      {
        "q": "How is ERA calculated in softball?",
        "a": "Earned runs times seven, divided by innings pitched, because a regulation softball game is seven innings. Three earned runs in 14 innings is a 1.50 ERA."
      },
      {
        "q": "Is a slap hit scored differently from a regular hit?",
        "a": "No. If the batter reaches safely without an error or fielder's choice, it is a hit, however softly it was struck."
      }
    ]
  },
  {
    "slug": "baseball-tryout-plan-template",
    "title": "Baseball Tryout Plan Template (Free Printable PDF)",
    "description": "Free printable baseball tryout plan, 2 pages: a two-hour schedule with timed runs, infield, outfield and hitting stations, pitchers and catchers, a live scrimmage, a station rotation, an equipment checklist and a numbered sign-in sheet. Works for softball too.",
    "excerpt": "Two hours, three stations, one scrimmage, and a sign-in sheet that gives every player a number. The plan that makes the evaluation forms mean something.",
    "tag": "Baseball",
    "date": "2026-12-24",
    "readingTime": "5 min read",
    "keywords": [
      "baseball tryout plan",
      "baseball tryout plan template",
      "how to run a baseball tryout",
      "youth baseball tryout drills",
      "baseball tryout schedule",
      "softball tryout plan"
    ],
    "body": [
      {
        "p": "An evaluation form only works if every player gets the same chances in the same order. That is what a tryout plan is for. This one runs two hours: check-in and throwing, timed runs, three stations that every group rotates through, a look at pitchers and catchers, and a live scrimmage at the end. It works the same way for softball."
      },
      {
        "download": {
          "href": "/downloads/baseball-tryout-plan.pdf",
          "label": "Baseball Tryout Plan Template (printable PDF, 2 pages)",
          "note": "Page 1: the two-hour schedule with what to watch in each block, a three-group station rotation, an equipment checklist and evaluator assignments. Page 2: a numbered sign-in sheet for 25 players. Free, no email required."
        }
      },
      {
        "h2": "The two hours"
      },
      {
        "table": {
          "headers": [
            "Time",
            "Block",
            "What you learn"
          ],
          "rows": [
            [
              "0:00",
              "Check-in, numbers on, warm-up and throwing",
              "Who can play catch. It tells you more than you expect"
            ],
            [
              "0:10",
              "Timed runs: home to first, home to home",
              "Speed as a number, two tries each"
            ],
            [
              "0:20",
              "Infield station",
              "Feet, hands, the exchange, the throw"
            ],
            [
              "0:40",
              "Outfield station",
              "First step, the catch, hitting a cutoff"
            ],
            [
              "0:55",
              "Hitting station",
              "Balance and contact on strikes"
            ],
            [
              "1:20",
              "Pitchers and catchers",
              "Strikes and composure; pop time"
            ],
            [
              "1:35",
              "Live scrimmage",
              "Decisions, effort, what happens after a mistake"
            ],
            [
              "1:55",
              "Wrap-up",
              "Tell them when they will hear, then collect every form"
            ]
          ]
        }
      },
      {
        "h2": "Numbers, not names"
      },
      {
        "p": "Page 2 is the sign-in sheet. Each player gets a number at the table, in the order they arrive, and wears it. Evaluators write numbers only. It is the cheapest way to keep last year's team, older siblings and the coach's own kid out of the scoring until the forms are in."
      },
      {
        "h2": "Three groups, same order"
      },
      {
        "p": "Split the players into three groups and send them through infield, outfield and hitting in a fixed rotation, with the same evaluators staying at each station. An evaluator who sees every player at one station uses one scale; an evaluator who follows a group around uses three. In the hitting station, two rounds of six swings is enough, and the second round is the one to score."
      },
      {
        "h2": "Do not skip the scrimmage"
      },
      {
        "p": "Stations show tools. The scrimmage shows a ballplayer: who backs up a throw, who knows how many outs there are, who is still playing hard after striking out. Three outs or five batters per half inning keeps it moving. If you only have ninety minutes, shorten the stations before you cut the game."
      },
      {
        "p": "When the roster is set, paste it into My-Team Sports once and the team has its own site: schedule with RSVPs, lineups, live scoring parents can follow, and season stats that add themselves up."
      }
    ],
    "related": [
      {
        "href": "/blog/baseball-tryout-evaluation-form",
        "label": "Baseball Tryout Evaluation Form",
        "note": "The form each evaluator fills in"
      },
      {
        "href": "/blog/softball-tryout-evaluation-form",
        "label": "Softball Tryout Evaluation Form",
        "note": "The softball version"
      },
      {
        "href": "/blog/baseball-depth-chart-template",
        "label": "Baseball Depth Chart",
        "note": "What comes after the roster"
      },
      {
        "href": "/blog/youth-baseball-practice-plan",
        "label": "Baseball Practice Plan",
        "note": "Your first practice, planned"
      }
    ],
    "faqs": [
      {
        "q": "How do you run a youth baseball tryout?",
        "a": "Number every player at check-in, warm up and throw, time them running, then rotate three groups through infield, outfield and hitting stations with the same evaluators at each. Look at pitchers and catchers separately, finish with a short live scrimmage, and collect the forms before anyone discusses names."
      },
      {
        "q": "How long should a baseball tryout last?",
        "a": "Two hours covers 20 to 30 players. Younger age groups can do it in ninety minutes with shorter stations. A second day is worth it only for the players on the bubble."
      },
      {
        "q": "What drills should a baseball tryout include?",
        "a": "Timed runs, ground balls with a throw to first, fly balls with a throw to a cutoff, live or machine hitting, a short bullpen for pitchers and catchers, and a scrimmage. Keep the drills simple so you are evaluating the player, not whether they understood the drill."
      },
      {
        "q": "How many evaluators do you need for a baseball tryout?",
        "a": "At least one per station who stays there all day, two if you have them. Evaluators should not be parents of players in that age group."
      }
    ]
  },
  {
    "slug": "volleyball-scouting-report-template",
    "title": "Volleyball Scouting Report Template (Free Printable PDF)",
    "description": "Free printable volleyball scouting report, 2 pages: key players, their offense and serve receive, their defense and block, a tendencies checklist, three keys to the match, and six court diagrams to chart their rotations.",
    "excerpt": "One opponent on one page from one match of watching: who they set, who can't pass, where the block is weak, and three keys. Page 2 is six courts, one per rotation.",
    "tag": "Volleyball",
    "date": "2026-12-24",
    "readingTime": "5 min read",
    "keywords": [
      "volleyball scouting report template",
      "volleyball scouting report pdf",
      "volleyball scouting sheet",
      "how to scout a volleyball team",
      "volleyball opponent scouting form",
      "volleyball rotation scouting chart"
    ],
    "body": [
      {
        "p": "Volleyball is the easiest team sport to scout from the stands, because every rally starts the same way and the same six players come around again. You do not need video. You need one match, a pen, and a page that asks the questions that turn into serving and blocking decisions. This is that page."
      },
      {
        "download": {
          "href": "/downloads/volleyball-scouting-report.pdf",
          "label": "Volleyball Scouting Report Template (printable PDF, 2 pages)",
          "note": "Page 1: opponent details, key players table, their offense, their defense and serve receive, a tendencies checklist and three keys. Page 2: six courts to chart their rotations, plus lines for where they get stuck and what you do about it. Free, no email required."
        }
      },
      {
        "h2": "Scout the serve receive first"
      },
      {
        "p": "At the youth and school level most points are won or lost on the first contact, so start there. Count their passers and find the one the others cover for. Write her number down; that is where your serves go. Then find the seam, the gap between two passers who both think the ball is the other's. A team that cannot pass cannot run the offense you were worried about."
      },
      {
        "h2": "Who they set when it matters"
      },
      {
        "table": {
          "headers": [
            "Line on the sheet",
            "What it tells you",
            "What you do"
          ],
          "rows": [
            [
              "Go-to hitter",
              "Where the ball goes at 22–22",
              "Put your best blocker in front of her"
            ],
            [
              "Set under pressure",
              "Almost always the outside",
              "Commit the block early on a bad pass"
            ],
            [
              "Setter dumps",
              "Whether she attacks on two",
              "One back-row defender watches her, not the ball"
            ],
            [
              "Out of system",
              "Free ball, tip or swing",
              "Know whether to back up or move in"
            ]
          ]
        }
      },
      {
        "h2": "The checklist that becomes a plan"
      },
      {
        "p": "Every ticked box is a decision. Weak in one rotation: serve tough and keep them there. Tips a lot: your middle-back defender plays shorter. Folds after errors: no missed serves when they are struggling, make them earn the way out. Misses serves under pressure: call the timeout before their server, not after."
      },
      {
        "h2": "Page 2: six rotations"
      },
      {
        "p": "Six small courts with the net at the top. For each rotation mark where the setter starts, circle the hitter who gets the ball, and put an X on the passer you serve at. You will not complete all six in one match and you do not need to. Get the rotation where they score in bunches and the one where they get stuck, and build your serving plan around those two."
      },
      {
        "p": "The report is for the bench; the rest of the week lives on your team's site. In My-Team Sports the roster, the schedule with RSVPs and a live score parents can follow are all on one page, and the AI assistant coach (the Coach add-on) turns your own results into a practice plan."
      }
    ],
    "related": [
      {
        "href": "/blog/volleyball-game-plan-template",
        "label": "Volleyball Game Plan",
        "note": "Your own rotation, subs and serving plan"
      },
      {
        "href": "/blog/volleyball-stat-sheet-template",
        "label": "Volleyball Stat Sheet",
        "note": "Chart your own team the same way"
      },
      {
        "href": "/blog/volleyball-rotation-explained",
        "label": "Volleyball Rotation Explained",
        "note": "The six zones and the overlap rule"
      },
      {
        "href": "/blog/volleyball-lineup-sheet-template",
        "label": "Volleyball Lineup Sheet",
        "note": "Your starting six by set"
      }
    ],
    "faqs": [
      {
        "q": "What should a volleyball scouting report include?",
        "a": "Their best five or six players with one strength and one weakness each, their system and go-to hitter, how they serve receive and who the weakest passer is, their base defense and block, a short tendencies checklist, and three keys your players can repeat."
      },
      {
        "q": "How do you scout a volleyball team without video?",
        "a": "Watch one match from high in the stands behind the end line. Spend the first set on numbers and serve receive, the second on who they set and when. Chart only the two rotations that matter: where they score most and where they get stuck."
      },
      {
        "q": "Where should you serve against a team you have scouted?",
        "a": "At their weakest passer or at the seam between two passers, and short if they struggle moving forward. Keep serving there until they prove they can pass it."
      },
      {
        "q": "How many keys should you give players before a match?",
        "a": "Three, in plain words: who to serve, who to block, what to do on a free ball. More than that and none of it is remembered at 20–20."
      }
    ]
  },
  {
    "slug": "baseball-scouting-report-template",
    "title": "Baseball Scouting Report Template (Free Printable PDF)",
    "description": "Free printable baseball scouting report, 2 pages: their hitters and how to pitch them, their pitchers and how to hit them, offense and defense tendencies, three keys to the game, and two field diagrams for a spray chart.",
    "excerpt": "One opponent on one page from one game in the stands: who hits, who pitches, who runs, where the defense is soft. Page 2 is two fields to chart where they put the ball.",
    "tag": "Baseball",
    "date": "2026-12-24",
    "readingTime": "5 min read",
    "keywords": [
      "baseball scouting report template",
      "baseball scouting report pdf",
      "baseball scouting sheet",
      "how to scout a baseball team",
      "youth baseball scouting report",
      "baseball spray chart template"
    ],
    "body": [
      {
        "p": "Scouting a youth baseball team is not about radar guns. It is about a short list of facts that change how you pitch, where you stand and when you run: their lead-off hitter bunts, their catcher cannot throw to second, their number four pulls everything. One game of watching gets you that list if the page asks for it."
      },
      {
        "download": {
          "href": "/downloads/baseball-scouting-report.pdf",
          "label": "Baseball Scouting Report Template (printable PDF, 2 pages)",
          "note": "Page 1: opponent details, a hitters table, a pitchers table, their offense and defense, a tendencies checklist and three keys. Page 2: two field diagrams for a spray chart, plus how you line up, how you pitch them and when you run. Free, no email required."
        }
      },
      {
        "h2": "Hitters: one line each"
      },
      {
        "p": "Five rows, because youth lineups are carried by four or five bats. For each one write which side he hits from, what he does at the plate in a few words, and a sentence your pitcher and catcher can use: \"first-pitch swinger, start him with a ball away\" or \"takes until he has a strike\". The last column is for speed, because a fast runner at first changes what your infield does on a ground ball."
      },
      {
        "h2": "Pitchers: tempo and control beat velocity"
      },
      {
        "p": "For each pitcher you see, note his arm side, what he throws, whether he works fast or slow, and how often he is in the zone. A pitcher who walks hitters tells your lineup to take until they see a strike. A pitcher who throws strikes with nothing behind them tells them to swing early. That one decision is worth more than any other line on the page."
      },
      {
        "h2": "Find the free bases"
      },
      {
        "ul": [
          "Catcher's arm: if he cannot throw to second, you run",
          "The weak arm in the outfield: take the extra base on balls hit to him",
          "Whether the pitcher holds runners at all",
          "Who covers on a bunt, and whether anyone covers third"
        ]
      },
      {
        "h2": "Page 2: the spray chart"
      },
      {
        "p": "Two fields, one for the top of their order and one for the bottom. Draw a line from home plate for every ball in play and mark it L, G or F. Three balls to the same side from the same hitter is a pattern; move a fielder two steps, not ten. Underneath, write how you line up, how you pitch them and when you run, in sentences your players will hear before infield warm-up."
      },
      {
        "p": "The report is for the bench; the rest of the week lives on your team's site. In My-Team Sports the roster, the schedule with RSVPs and a live score parents can follow are all on one page, and the AI assistant coach (the Coach add-on) turns your own results into a practice plan."
      }
    ],
    "related": [
      {
        "href": "/blog/baseball-game-plan-template",
        "label": "Baseball Game Plan",
        "note": "Your pitching plan, signs and subs"
      },
      {
        "href": "/blog/baseball-stat-sheet-template",
        "label": "Baseball Stat Sheet",
        "note": "Keep the same numbers on your own team"
      },
      {
        "href": "/blog/baseball-pitch-count-tracker-template",
        "label": "Pitch Count Tracker",
        "note": "Know who you have available"
      },
      {
        "href": "/blog/baseball-depth-chart-template",
        "label": "Baseball Depth Chart",
        "note": "Who plays where"
      }
    ],
    "faqs": [
      {
        "q": "What should a baseball scouting report include?",
        "a": "Their four or five best hitters and how to pitch each, the pitchers you are likely to face and how to hit them, whether they bunt and steal, the catcher's arm, any soft spot in the defense, and three keys in plain words."
      },
      {
        "q": "How do you scout a youth baseball team?",
        "a": "Watch one of their games from behind home plate. Chart where each ball is put in play, note who swings early and who takes, time the catcher's throw to second in warm-ups, and watch what they do with a runner on first."
      },
      {
        "q": "What is a spray chart?",
        "a": "A field diagram with a line drawn for every ball a hitter or a team puts in play. After a game or two it shows where they tend to hit it, which tells you where to position your fielders."
      },
      {
        "q": "Is scouting worth it in youth baseball?",
        "a": "In proportion, yes. One page from one game takes an hour and changes how you pitch to two hitters and when you run. That is usually a run or two."
      }
    ]
  },
  {
    "slug": "softball-scouting-report-template",
    "title": "Softball Scouting Report Template (Free Printable PDF)",
    "description": "Free printable softball scouting report, 2 pages: their hitters and slappers, their pitchers and what they throw, short-game and baserunning tendencies, the defense's soft spots, three keys, and two field diagrams for a spray chart.",
    "excerpt": "Built for fastpitch: who slaps, who bunts, what their pitcher throws when she is ahead, whether the corners play in. One page from one game, with a spray chart on page 2.",
    "tag": "Softball",
    "date": "2026-12-24",
    "readingTime": "5 min read",
    "keywords": [
      "softball scouting report template",
      "softball scouting report pdf",
      "fastpitch scouting report",
      "softball scouting sheet",
      "how to scout a softball team",
      "softball spray chart template"
    ],
    "body": [
      {
        "p": "A softball game turns on fewer things than a baseball game: one pitcher throws most of the innings, the bases are close, and the short game is always on. That makes a scouting report worth more, because the same three or four facts come up every inning. This page is built around them."
      },
      {
        "download": {
          "href": "/downloads/softball-scouting-report.pdf",
          "label": "Softball Scouting Report Template (printable PDF, 2 pages)",
          "note": "Page 1: opponent details, a hitters table with a speed and slap column, a pitchers table, their offense and defense, a tendencies checklist and three keys. Page 2: two field diagrams for a spray chart, plus how you line up, how you pitch them and when you run. Free, no email required."
        }
      },
      {
        "h2": "Start with their pitcher"
      },
      {
        "p": "You will face her for most of the game, so she gets the most attention. Write down what she throws, and more importantly what she throws when she is ahead in the count and when she is behind. A pitcher who goes to the change-up with two strikes can be waited on. One who lives on the rise ball is asking your hitters to lay off anything above the hands. Note her control too: a pitcher who walks two an inning is beaten by patience, not swings."
      },
      {
        "h2": "Slappers, bunters and speed"
      },
      {
        "p": "Mark every slapper and every player who bunts for a hit, with her number. Your corners need to know before she steps in, not after she is standing on first. The speed column matters for the same reason: with a fast runner, a routine grounder to short is a close play, and your infield has to play a step in."
      },
      {
        "h2": "Where their defense gives"
      },
      {
        "table": {
          "headers": [
            "What you saw",
            "What it means for you"
          ],
          "rows": [
            [
              "Catcher's throw is slow or high",
              "Run on the first pitch"
            ],
            [
              "Corners stay back",
              "Bunt until they move in"
            ],
            [
              "Corners crash hard",
              "Slap or swing away past them"
            ],
            [
              "Nobody covers third on a bunt",
              "The runner from first keeps going"
            ],
            [
              "An outfielder with a weak arm",
              "Take the extra base on balls hit to her"
            ]
          ]
        }
      },
      {
        "h2": "Page 2: where they hit it"
      },
      {
        "p": "Two fields, top of the order and bottom. Draw a line for every ball in play. Slappers will fill the left side; power hitters will show you a pull side within two at-bats. Shade your outfield and say it out loud before the game so nobody is guessing."
      },
      {
        "p": "The report is for the bench; the rest of the week lives on your team's site. In My-Team Sports the roster, the schedule with RSVPs and a live score parents can follow are all on one page, and the AI assistant coach (the Coach add-on) turns your own results into a practice plan."
      }
    ],
    "related": [
      {
        "href": "/blog/softball-game-plan-template",
        "label": "Softball Game Plan",
        "note": "Your pitching plan, signs and subs"
      },
      {
        "href": "/blog/softball-stat-sheet-template",
        "label": "Softball Stat Sheet",
        "note": "The same numbers for your own team"
      },
      {
        "href": "/blog/softball-depth-chart-template",
        "label": "Softball Depth Chart",
        "note": "Who plays where, two deep"
      },
      {
        "href": "/blog/baseball-scouting-report-template",
        "label": "Baseball Scouting Report",
        "note": "The baseball version"
      }
    ],
    "faqs": [
      {
        "q": "What should a softball scouting report include?",
        "a": "What their pitcher throws and when, their best hitters and how to pitch them, who slaps and bunts, how aggressive they are on the bases, the catcher's arm, how the corners play the bunt, and three keys for your team."
      },
      {
        "q": "How do you scout a fastpitch pitcher?",
        "a": "Watch from behind the plate for two innings. Note her pitches, her speed, and what she throws ahead and behind in the count. Count walks. Then decide one approach for your hitters: patient, or swinging early."
      },
      {
        "q": "How do you defend a team with slappers?",
        "a": "Know who they are before the at-bat. Bring the corners and the shortstop in a step, shade the outfield toward left, and make the play at first quickly rather than perfectly."
      },
      {
        "q": "How long does it take to scout a softball team?",
        "a": "One game. Most of the page is filled in by the third inning; the rest of the game confirms it."
      }
    ]
  },
  {
    "slug": "soccer-scouting-report-template",
    "title": "Soccer Scouting Report Template (Free Printable PDF)",
    "description": "Free printable soccer scouting report, 2 pages: key players, how they attack and defend, set pieces, a tendencies checklist, three keys to the match, and field diagrams for their shape and their corners.",
    "excerpt": "One opponent on one page from one match on the touchline: their shape, their danger player, where the space is, and three keys. Page 2 is a field to draw them on.",
    "tag": "Soccer",
    "date": "2026-12-24",
    "readingTime": "5 min read",
    "keywords": [
      "soccer scouting report template",
      "soccer scouting report pdf",
      "soccer opponent scouting form",
      "how to scout a soccer team",
      "youth soccer scouting report",
      "soccer match analysis template"
    ],
    "body": [
      {
        "p": "Most youth soccer teams do two or three things over and over: play through one player, attack down one side, defend corners the same way every time. A scouting report is the habit of writing those things down so your team hears them at training instead of discovering them in the first half."
      },
      {
        "download": {
          "href": "/downloads/soccer-scouting-report.pdf",
          "label": "Soccer Scouting Report Template (printable PDF, 2 pages)",
          "note": "Page 1: opponent details, key players table, their attack, their defense, a tendencies checklist and three keys. Page 2: a full field for their shape, a half field for corners and free kicks, and lines for where the space is and what you do about it. Free, no email required."
        }
      },
      {
        "h2": "Watch the team, not the ball"
      },
      {
        "p": "For the first ten minutes write only their formation and the numbers. Then pick out the player everything goes through. There is nearly always one, and the line on the sheet that matters most is who marks her and how. After that, look away from the ball: where do their fullbacks stand when they attack, and how much space is behind them?"
      },
      {
        "h2": "The questions that turn into a plan"
      },
      {
        "table": {
          "headers": [
            "Line on the sheet",
            "If the answer is…",
            "Then you…"
          ],
          "rows": [
            [
              "Build-up",
              "Short from the back",
              "Press their weaker center back"
            ],
            [
              "Back line",
              "High",
              "Play early balls behind for your fastest forward"
            ],
            [
              "Width",
              "From the fullbacks",
              "Counter into the space they leave"
            ],
            [
              "Keeper",
              "Stays on her line",
              "Cross and through-ball freely"
            ],
            [
              "After losing it",
              "They drop off",
              "Take your time building; they will not press"
            ]
          ]
        }
      },
      {
        "h2": "Set pieces decide close games"
      },
      {
        "p": "Note who takes their corners and where they go: near post, far post or short. Note whether they defend corners by zone or player-to-player, and who they leave up the field. A youth match between even teams is often settled by one corner, and it is the easiest part of the game to prepare for."
      },
      {
        "h2": "Page 2: draw their shape"
      },
      {
        "p": "A full field to write their numbers where they actually stand, which is rarely where the formation says, and a half field for their corner routine. Draw what you saw twice, not what you saw once. Then fill in the two boxes at the bottom: where the space is, and what you do about it."
      },
      {
        "p": "The report is for the bench; the rest of the week lives on your team's site. In My-Team Sports the roster, the schedule with RSVPs and a live score parents can follow are all on one page, and the AI assistant coach (the Coach add-on) turns your own results into a practice plan."
      }
    ],
    "related": [
      {
        "href": "/blog/soccer-game-plan-template",
        "label": "Soccer Game Plan",
        "note": "Your shape, subs and set pieces for the match"
      },
      {
        "href": "/blog/soccer-formations-by-age",
        "label": "Youth Soccer Formations by Age",
        "note": "7v7, 9v9 and 11v11 shapes"
      },
      {
        "href": "/blog/soccer-lineup-formation-sheet",
        "label": "Lineup & Formation Sheet",
        "note": "Write your own eleven"
      },
      {
        "href": "/blog/soccer-positions-explained",
        "label": "Soccer Positions Explained",
        "note": "With a printable cheat sheet"
      }
    ],
    "faqs": [
      {
        "q": "What should a soccer scouting report include?",
        "a": "Their formation, their best players and who marks them, how they build up and where their width comes from, how high they defend and whether they press, their set-piece routines, and three keys your players can repeat."
      },
      {
        "q": "How do you scout a youth soccer team?",
        "a": "Watch one match from as high and as central as you can. Write the shape and numbers first, find the player they play through, then watch away from the ball for the space they leave. Note every corner and free kick."
      },
      {
        "q": "What do you look for when scouting an opponent?",
        "a": "Patterns, not moments. The side they attack down, the defender who is slow to turn, what the keeper does on crosses, and what they do in the five seconds after losing the ball."
      },
      {
        "q": "How do you share a scouting report with young players?",
        "a": "Three sentences at the last training before the match, then walk through one thing on the field. Keep the sheet for the coaches."
      }
    ]
  },
  {
    "slug": "volleyball-game-plan-template",
    "title": "Volleyball Game Plan Template (Free Printable PDF)",
    "description": "Free printable volleyball game plan, 2 pages: starting rotation for three sets, sub plan, offense and serving plan, defense and blocking assignments, three keys, between-sets notes and timeouts, plus a rotation-by-rotation serve card.",
    "excerpt": "Starting rotations, subs, who you serve at and who you block, decided before the first whistle. Page 2 is a card with one row for each of your six rotations.",
    "tag": "Volleyball",
    "date": "2026-12-24",
    "readingTime": "5 min read",
    "keywords": [
      "volleyball game plan template",
      "volleyball game plan pdf",
      "volleyball match plan",
      "volleyball coaching game plan sheet",
      "volleyball serving plan",
      "volleyball rotation card"
    ],
    "body": [
      {
        "p": "A volleyball timeout is short, and half of it is gone before the players are looking at you. The coaches who use it well are not thinking faster. They decided most of it before the match and are reading it off a page. This is the page."
      },
      {
        "download": {
          "href": "/downloads/volleyball-game-plan.pdf",
          "label": "Volleyball Game Plan Template (printable PDF, 2 pages)",
          "note": "Page 1: starting rotation diagrams for three sets, libero, a sub table, offense and serving lines, defense lines, three keys, a between-sets box and a timeout plan. Page 2: a rotation and serve card, two copies to cut apart. Free, no email required."
        }
      },
      {
        "h2": "Start with the rotation, not the lineup"
      },
      {
        "p": "Three small courts, one per set. Where you start your setter decides which of your rotations the other team sees most, so start in the one that scores and get through the weak one quickly. If you lost the first set in a particular rotation, the second court is where you fix it by starting one spot earlier or later."
      },
      {
        "h2": "A serving plan in two lines"
      },
      {
        "p": "\"Serve at number 7, zone 5\" and \"short serve when their setter is back row\". That is a serving plan. It only works if every server knows it before she walks back to the line, which is why it is written down. If you have scouted them, copy the target from your scouting report."
      },
      {
        "h2": "Decide the defensive rules once"
      },
      {
        "ul": [
          "Who blocks their best hitter, and whether you give her line or cross",
          "Who covers tips, so it is one player's job and not everyone's",
          "What you do when they go on a run: timeout, sub, or serve-receive change",
          "When your passing sub comes in"
        ]
      },
      {
        "h2": "Page 2: the rotation card"
      },
      {
        "p": "Six rows, one for each rotation: who serves, who is front row, who is back row, what you run in serve receive, and what you do if you are stuck there. The last column is the one you will read most. Deciding in advance that rotation four gets a quick set to the middle or a different passing pattern is the difference between giving up two points there and giving up six. There are two copies; cut the bottom one off for your assistant."
      },
      {
        "p": "The plan is for the bench. In My-Team Sports the lineup, the schedule and a live set-by-set score for parents are on your team's own site, and the AI assistant coach (the Coach add-on) turns your match results into a practice plan."
      }
    ],
    "related": [
      {
        "href": "/blog/volleyball-scouting-report-template",
        "label": "Volleyball Scouting Report",
        "note": "Where the serving targets come from"
      },
      {
        "href": "/blog/volleyball-lineup-sheet-template",
        "label": "Volleyball Lineup Sheet",
        "note": "The slip you hand the scorer"
      },
      {
        "href": "/blog/volleyball-rotation-explained",
        "label": "Volleyball Rotation Explained",
        "note": "The overlap rule in plain words"
      },
      {
        "href": "/blog/volleyball-score-sheet-template",
        "label": "Volleyball Score Sheet",
        "note": "Keep the book"
      }
    ],
    "faqs": [
      {
        "q": "What goes in a volleyball game plan?",
        "a": "Your starting rotation for each set, a sub plan, your offensive system and serve-receive pattern, serving targets, blocking and defensive assignments, three keys to win, and when you will use your timeouts."
      },
      {
        "q": "How do you decide your starting rotation?",
        "a": "Start in the rotation where you score most, and count how many times you will pass through your weakest one. Many coaches start their best server in zone 1 or their setter in the back row so she has three front-row hitters."
      },
      {
        "q": "When should you call a timeout in volleyball?",
        "a": "After the other team scores three in a row, or before their best server, not after she has run off five. Decide the trigger before the match so it is not an emotional call."
      },
      {
        "q": "What is a serve-receive rotation card?",
        "a": "A table with one row per rotation showing who is where and what play you run when receiving serve in that rotation. It lets you fix a bad rotation with a planned change rather than a guess."
      }
    ]
  },
  {
    "slug": "baseball-game-plan-template",
    "title": "Baseball Game Plan Template (Free Printable PDF)",
    "description": "Free printable baseball game plan, 2 pages: batting order and positions, pitching plan with limits, approach at the plate, defensive calls, signs, three keys, and what you do if it goes wrong, plus two dugout cards to cut out.",
    "excerpt": "Batting order, who pitches how long, your signs and your defensive calls on one page, decided before the first pitch. Page 2 is two dugout cards.",
    "tag": "Baseball",
    "date": "2026-12-24",
    "readingTime": "5 min read",
    "keywords": [
      "baseball game plan template",
      "baseball game plan pdf",
      "baseball coaching game plan sheet",
      "baseball dugout card template",
      "youth baseball game plan",
      "baseball pitching plan template"
    ],
    "body": [
      {
        "p": "The hardest decisions in a youth baseball game arrive at the worst moments: your pitcher is at his limit with the bases loaded, a parent is asking when her son gets in, and the other team just bunted for the third time. A game plan is those decisions made at the kitchen table the night before."
      },
      {
        "download": {
          "href": "/downloads/baseball-game-plan.pdf",
          "label": "Baseball Game Plan Template (printable PDF, 2 pages)",
          "note": "Page 1: batting order with positions and planned subs, a pitching plan with limits, catcher innings and base coaches, approach at the plate, defensive calls, signs, three keys and a what-if section. Page 2: two dugout cards with positions by inning, subs, pitchers and signs. Free, no email required."
        }
      },
      {
        "h2": "The pitching plan comes first"
      },
      {
        "p": "Write who starts, how many innings you expect, his pitch limit, and who is next. Then write the sentence that matters: \"we change pitchers when…\". A number of pitches, a number of walks in an inning, whatever your rule is. A decision made in advance is easier to carry out with a kid looking at you from the mound, and it protects arms, because the plan does not get greedy in the fifth inning."
      },
      {
        "h2": "Subs are part of the plan, not an afterthought"
      },
      {
        "p": "The batting order table has a column for who comes in, in which inning, for whom. Fill it in before the game and every player knows when he is playing. The dugout cards on page 2 take it further: positions for each inning, with an X for the bench. Every player should have an X somewhere and a position somewhere."
      },
      {
        "h2": "What you decide in advance"
      },
      {
        "table": {
          "headers": [
            "At the plate and on the bases",
            "In the field"
          ],
          "rows": [
            [
              "Approach against their pitcher: patient or early",
              "Infield depth early and late"
            ],
            [
              "Who has the green light to steal",
              "Bunt coverage: who fields, who covers"
            ],
            [
              "When you bunt",
              "First-and-third defense"
            ],
            [
              "What you do with runners on first and third",
              "Who is the cutoff on throws home"
            ],
            [
              "Two-strike approach",
              "Which hitter you pitch around"
            ]
          ]
        }
      },
      {
        "h2": "Signs today"
      },
      {
        "p": "An indicator, then steal, bunt, hit-and-run, take, and a wipe-off. Write them on the plan and on the dugout cards. Change the indicator, not the signs, if you think they have been picked up."
      },
      {
        "p": "The plan is for the dugout. In My-Team Sports the lineup and schedule are on your team's own site, the Scorekeeper lets a parent score the game live for everyone who could not come, and the stats add themselves up afterwards."
      }
    ],
    "related": [
      {
        "href": "/blog/baseball-scouting-report-template",
        "label": "Baseball Scouting Report",
        "note": "What you know about them"
      },
      {
        "href": "/blog/baseball-lineup-card-template",
        "label": "Baseball Lineup Card",
        "note": "The card you hand the umpire"
      },
      {
        "href": "/blog/baseball-pitch-count-tracker-template",
        "label": "Pitch Count Tracker",
        "note": "Counts and required rest"
      },
      {
        "href": "/blog/baseball-stat-sheet-template",
        "label": "Baseball Stat Sheet",
        "note": "Add up the game afterwards"
      }
    ],
    "faqs": [
      {
        "q": "What goes in a baseball game plan?",
        "a": "The batting order and positions, planned substitutions, a pitching plan with limits, your approach at the plate, defensive calls such as bunt coverage and first-and-third, your signs, and three keys to win."
      },
      {
        "q": "How do you plan pitching for a youth baseball game?",
        "a": "Decide the starter, his expected innings and pitch limit, and who relieves him, then write the rule for making the change. Check your league's pitch-count and rest rules before the game, not during it."
      },
      {
        "q": "How do you make sure every player gets playing time?",
        "a": "Plan it on paper. Write positions for every inning with an X for the bench, and check that each player has innings in the field and that no one sits twice before everyone has sat once."
      },
      {
        "q": "What signs does a youth baseball team need?",
        "a": "An indicator plus steal, bunt, take and a wipe-off covers almost every situation. Add hit-and-run when the team is ready for it."
      }
    ]
  },
  {
    "slug": "softball-game-plan-template",
    "title": "Softball Game Plan Template (Free Printable PDF)",
    "description": "Free printable softball game plan, 2 pages: batting order with DP/FLEX, pitching plan, short-game and baserunning calls, defensive calls, signs, three keys, and a tiebreaker plan, plus two dugout cards to cut out.",
    "excerpt": "Lineup with the DP and FLEX, who is in the circle and for how long, your short game and your signs. One page, decided before the first pitch, with dugout cards on page 2.",
    "tag": "Softball",
    "date": "2026-12-24",
    "readingTime": "5 min read",
    "keywords": [
      "softball game plan template",
      "softball game plan pdf",
      "fastpitch game plan",
      "softball coaching game plan sheet",
      "softball dugout card template",
      "softball lineup and pitching plan"
    ],
    "body": [
      {
        "p": "Softball moves fast: sixty feet between bases, a pitcher about forty feet away, and a short game that can score a run without a ball leaving the infield. There is no time to think it through during the game. This page is where you think it through first."
      },
      {
        "download": {
          "href": "/downloads/softball-game-plan.pdf",
          "label": "Softball Game Plan Template (printable PDF, 2 pages)",
          "note": "Page 1: batting order with DP and FLEX rows and planned subs, a pitching plan, catcher innings and courtesy runners, approach at the plate, defensive calls, signs, three keys and a what-if section with the tiebreaker. Page 2: two seven-inning dugout cards. Free, no email required."
        }
      },
      {
        "h2": "The lineup, with the DP and FLEX written in"
      },
      {
        "p": "The batting order table has nine spots plus a DP row and a FLEX row, so the tenth player is on the page instead of in your head. Next to each name is a column for planned subs. Courtesy runners for the pitcher and catcher have their own line; decide who they are now, because the umpire will ask you with ten seconds' notice."
      },
      {
        "h2": "The circle"
      },
      {
        "p": "List who starts, how many innings you expect, her best pitch, and who is ready behind her. Softball pitchers can throw more innings than baseball pitchers, which is exactly why the second name matters: tournaments are lost on Sunday afternoon by teams that only developed one arm. Write the rule for making a change before the game."
      },
      {
        "h2": "Your short game, in advance"
      },
      {
        "ul": [
          "Who has the green light to steal, and on which pitch",
          "When you bunt, and who your slappers are",
          "What you do with runners on first and third",
          "Whether the squeeze is on today, and the sign"
        ]
      },
      {
        "h2": "Defense against theirs"
      },
      {
        "p": "The field column asks the questions the other team's short game will ask you: how deep the infield plays, who covers on a bunt, how you defend first-and-third, and which hitters the corners move in for. If you have a scouting report on them, the numbers go here."
      },
      {
        "h2": "The tiebreaker"
      },
      {
        "p": "Many leagues start extra innings with a runner on second. Decide now who that runner is and whether you bunt her to third. It is the one inning where a plan is worth a run."
      },
      {
        "p": "The plan is for the dugout. In My-Team Sports the lineup and schedule are on your team's own site, a parent can score the game live from the bench for everyone who could not come, and the season stats add themselves up."
      }
    ],
    "related": [
      {
        "href": "/blog/softball-scouting-report-template",
        "label": "Softball Scouting Report",
        "note": "What you know about them"
      },
      {
        "href": "/blog/softball-lineup-card-template",
        "label": "Softball Lineup Card",
        "note": "The card for the umpire"
      },
      {
        "href": "/blog/softball-depth-chart-template",
        "label": "Softball Depth Chart",
        "note": "Who backs up whom"
      },
      {
        "href": "/blog/softball-stat-sheet-template",
        "label": "Softball Stat Sheet",
        "note": "Add up the game afterwards"
      }
    ],
    "faqs": [
      {
        "q": "What goes in a softball game plan?",
        "a": "The batting order including DP and FLEX, planned subs and courtesy runners, a pitching plan, your short-game and stealing calls, defensive calls for bunts and first-and-third, your signs, three keys, and a plan for a tiebreaker inning."
      },
      {
        "q": "How do you use the DP and FLEX in a lineup?",
        "a": "The DP bats in the order in place of the FLEX, who plays defense and is listed tenth. It lets a strong hitter bat for a strong defender. Rules on re-entry and on the DP playing defense vary, so check your league's."
      },
      {
        "q": "What do you do in a softball tiebreaker inning?",
        "a": "With a runner starting on second and no outs, most teams bunt her to third and try to score her with a ground ball or fly ball. On defense, decide whether you play the infield in."
      },
      {
        "q": "How many pitchers should you plan to use?",
        "a": "Plan for two in every game even if you hope to use one. Write down who the second one is and when she starts warming up."
      }
    ]
  },
  {
    "slug": "soccer-game-plan-template",
    "title": "Soccer Game Plan Template (Free Printable PDF)",
    "description": "Free printable soccer game plan, 2 pages: a field to write your starting shape, a sub plan, what you do with and without the ball, set pieces, three keys and a halftime box, plus set-piece cards for corners, free kicks and penalties.",
    "excerpt": "Your shape, your subs, how you press and what you do on corners, decided before kickoff so halftime is for adjusting. Page 2 is set-piece cards.",
    "tag": "Soccer",
    "date": "2026-12-24",
    "readingTime": "5 min read",
    "keywords": [
      "soccer game plan template",
      "soccer game plan pdf",
      "soccer match plan template",
      "soccer coaching game plan sheet",
      "soccer set piece template",
      "youth soccer game plan"
    ],
    "body": [
      {
        "p": "Soccer gives a coach less control during play than almost any sport. There are no timeouts, and whatever you shout from the touchline reaches the two players nearest you. So the plan has to be in the players before kickoff, which means it has to be in the coach first. One page is enough."
      },
      {
        "download": {
          "href": "/downloads/soccer-game-plan.pdf",
          "label": "Soccer Game Plan Template (printable PDF, 2 pages)",
          "note": "Page 1: a field for your starting shape, a sub table, formation, captain and keeper, what you do with and without the ball, three keys, a halftime box and a playing-time section. Page 2: set-piece cards for your corner, their corner, free kicks, throw-ins, goal kicks and penalties. Free, no email required."
        }
      },
      {
        "h2": "Write the names on the field"
      },
      {
        "p": "Draw the shape with names, not positions. It is the fastest way to see a problem before the match: two left-footers on the right, your only fast defender on the bench. The sub table next to it has the minute or quarter, who comes on, who comes off and where. Fill it in beforehand and playing time stops being a negotiation."
      },
      {
        "h2": "With the ball, without the ball"
      },
      {
        "table": {
          "headers": [
            "With the ball",
            "Without the ball"
          ],
          "rows": [
            [
              "Play out from the back, or go long",
              "Press high, hold the middle, or drop off"
            ],
            [
              "Who we play through",
              "The trigger for pressing"
            ],
            [
              "Where our width comes from",
              "Who marks their best player"
            ],
            [
              "What we do in the first five minutes",
              "Whether the back line steps up or drops"
            ],
            [
              "What we do when we win it back",
              "What we do when we lose it"
            ]
          ]
        }
      },
      {
        "p": "Each line is one sentence. If you cannot write it in a sentence, the players will not be able to do it."
      },
      {
        "h2": "Three keys and a halftime box"
      },
      {
        "p": "Three keys in the players' words, said before kickoff and again at the break. The halftime box is for the two things that changed: what they are doing that you did not expect, and what you will do about it. You have a few minutes; a box that size is the right amount to say."
      },
      {
        "h2": "Page 2: set pieces"
      },
      {
        "p": "Two half fields, one for your corner and one for defending theirs, with a line for each job: taker, near post, far post, edge of the box, who stays back, who is on the posts. Below that, free kicks, throw-ins, goal kicks, and your five penalty takers in order. One routine each, practiced until it is boring."
      },
      {
        "p": "The plan is for match day. In My-Team Sports the lineup, the schedule with RSVPs and a live score for parents are on your team's own site, and the AI assistant coach (the Coach add-on) turns your results into a themed practice."
      }
    ],
    "related": [
      {
        "href": "/blog/soccer-scouting-report-template",
        "label": "Soccer Scouting Report",
        "note": "What you know about them"
      },
      {
        "href": "/blog/soccer-lineup-formation-sheet",
        "label": "Lineup & Formation Sheet",
        "note": "Your shape on its own page"
      },
      {
        "href": "/blog/soccer-substitution-rotation-planner",
        "label": "Substitution Rotation Planner",
        "note": "Equal playing time, planned"
      },
      {
        "href": "/blog/soccer-formations-by-age",
        "label": "Youth Soccer Formations by Age",
        "note": "7v7, 9v9 and 11v11"
      }
    ],
    "faqs": [
      {
        "q": "What goes in a soccer game plan?",
        "a": "Your formation with names, a substitution plan, how you build up and where your width comes from, how and when you press, who marks their best player, your set-piece routines, and three keys to win."
      },
      {
        "q": "How do you plan substitutions in youth soccer?",
        "a": "On paper before the match: the minute or quarter, who comes on, who comes off, and the position. It keeps playing time fair and stops you forgetting a player on the bench."
      },
      {
        "q": "What should you say at halftime?",
        "a": "Two things at most: what the other team is doing that needs an answer, and the one change you are making. Then repeat your three keys."
      },
      {
        "q": "How many set-piece routines does a youth team need?",
        "a": "One attacking corner, one way of defending corners, and a rule for free kicks near the box. A single routine everyone knows beats three that half the team remembers."
      }
    ]
  },
  {
    "slug": "hockey-stat-sheet-template",
    "title": "Hockey Stat Sheet Template (Free Printable PDF)",
    "description": "Free printable hockey stat sheet, 2 pages: a game sheet with goals, assists, points, plus/minus, shots, penalty minutes and face-offs for every skater, goalie lines and shots by period, plus season totals and a rink shot chart.",
    "excerpt": "One game on page 1 for every skater and both goalies. Page 2 is the season, with a rink to chart where shots come from and the formulas for save percentage and goals-against average.",
    "tag": "Hockey",
    "date": "2026-12-24",
    "readingTime": "5 min read",
    "keywords": [
      "hockey stat sheet template",
      "hockey stat sheet pdf",
      "printable hockey stat sheet",
      "hockey stats tracker",
      "youth hockey stat sheet",
      "hockey shot chart template"
    ],
    "body": [
      {
        "p": "The official score sheet records goals and penalties. It will not tell you who was on the ice for the goals against, who is winning face-offs, or where your shots are coming from. A stat sheet does, and one parent in the stands can keep it."
      },
      {
        "download": {
          "href": "/downloads/hockey-stat-sheet.pdf",
          "label": "Hockey Stat Sheet Template (printable PDF, 2 pages)",
          "note": "Page 1: lines for 15 skaters (G, A, PTS, +/–, SOG, PIM, face-offs won and lost) with team totals, two goalie lines, shots and goals by period, special teams. Page 2: season totals, a rink shot chart, goalie season lines and the formulas. Free, no email required."
        }
      },
      {
        "h2": "What each column means"
      },
      {
        "table": {
          "headers": [
            "Column",
            "Meaning"
          ],
          "rows": [
            [
              "G / A / PTS",
              "Goals, assists, and points (goals plus assists)"
            ],
            [
              "+ / –",
              "On the ice for an even-strength goal for (+1) or against (–1)"
            ],
            [
              "SOG",
              "Shots on goal: shots that score or are saved, not misses or blocks"
            ],
            [
              "PIM",
              "Penalty minutes"
            ],
            [
              "FO won / lost",
              "Face-offs taken and won"
            ],
            [
              "Save %",
              "Saves divided by shots against"
            ]
          ]
        }
      },
      {
        "h2": "Plus/minus needs a second pair of eyes"
      },
      {
        "p": "It is the hardest column to keep and the most useful at the youth level, because it shows which lines keep the puck at the right end. The stat-keeper needs to know who is on the ice when a goal goes in, so have her note the line or the numbers as each shift starts. A power-play goal does not count either way: no plus for the team that scored it, no minus for the penalty killers."
      },
      {
        "h2": "The shot chart"
      },
      {
        "p": "Page 2 has a rink. Mark an X where each of your shots comes from and circle the goals. After a handful of games the picture is plain: a team that shoots from the boards and the blue line scores less than one that gets to the slot, whatever the shot total says. It is the best single piece of evidence you can show a team about where goals come from."
      },
      {
        "h2": "Goalies: two numbers"
      },
      {
        "p": "Save percentage is saves divided by shots against. Goals-against average is goals against times the length of your game in minutes, divided by minutes played. For young goalies, save percentage is the fairer number, because it does not punish a goalie for playing behind a team that gives up forty shots."
      },
      {
        "p": "In My-Team Sports the roster, schedule and a live score for parents are on your team's own site, and stat categories adapt to hockey, so season totals do not have to be added up by hand."
      }
    ],
    "related": [
      {
        "href": "/blog/hockey-score-sheet-template",
        "label": "Hockey Score Sheet",
        "note": "The scorekeeper's page"
      },
      {
        "href": "/blog/hockey-line-chart-template",
        "label": "Hockey Line Chart",
        "note": "Lines and pairings on one sheet"
      },
      {
        "href": "/blog/hockey-shift-chart-template",
        "label": "Hockey Shift Chart",
        "note": "Track ice time"
      },
      {
        "href": "/blog/hockey-practice-plan-template",
        "label": "Hockey Practice Plan",
        "note": "Sixty minutes of ice, planned"
      }
    ],
    "faqs": [
      {
        "q": "What stats should you track in youth hockey?",
        "a": "Goals, assists, shots on goal, plus/minus and penalty minutes for skaters; shots against, goals against and save percentage for goalies; and shots by period for the team. Add face-offs if you have a second person."
      },
      {
        "q": "How is plus/minus calculated in hockey?",
        "a": "A player gets +1 for being on the ice when their team scores at even strength or shorthanded, and –1 for being on the ice when the other team scores at even strength or shorthanded. Power-play goals do not count."
      },
      {
        "q": "How do you calculate save percentage?",
        "a": "Saves divided by shots on goal against. Twenty-seven saves on 30 shots is .900."
      },
      {
        "q": "What counts as a shot on goal?",
        "a": "A shot that goes in or would have gone in if the goalie had not stopped it. Shots that miss the net, hit the post or are blocked by a skater are not shots on goal."
      }
    ]
  },
  {
    "slug": "hockey-score-sheet-template",
    "title": "Hockey Score Sheet Template (Free Printable PDF)",
    "description": "Free printable hockey score sheet, 2 pages: score and shots by period, a scoring table with goal, assists, time and type, a penalty table with infraction and times, plus rosters for both teams, goalie lines and officials.",
    "excerpt": "The scorekeeper's page: every goal with its assists and time, every penalty with when it starts and ends. Page 2 has both rosters and the goalie lines.",
    "tag": "Hockey",
    "date": "2026-12-24",
    "readingTime": "5 min read",
    "keywords": [
      "hockey score sheet template",
      "hockey score sheet pdf",
      "printable hockey score sheet",
      "hockey game sheet",
      "hockey scoresheet template",
      "how to fill out a hockey score sheet"
    ],
    "body": [
      {
        "p": "Sooner or later every hockey parent gets handed the score sheet. It looks worse than it is: a hockey game sheet records four things — who is playing, who scored, who was penalized, and the shots. This template lays those out in the order you will need them, with the abbreviations printed at the bottom."
      },
      {
        "download": {
          "href": "/downloads/hockey-score-sheet.pdf",
          "label": "Hockey Score Sheet Template (printable PDF, 2 pages)",
          "note": "Page 1: game details, score by period, shots by period, a scoring table (11 goals) with period, time, team, scorer, two assists and type, and a penalty table (9 rows) with infraction, minutes and times. Page 2: 20-player rosters for both teams, goalie lines, coach initials and officials. Free, no email required."
        }
      },
      {
        "h2": "Before the puck drops"
      },
      {
        "p": "Fill in page 2 first: both rosters with numbers, captain marked C and alternates A, and anyone not dressed crossed out. Ask each coach to check and initial their roster. It takes a minute and settles most arguments about who scored before they start."
      },
      {
        "h2": "Recording a goal"
      },
      {
        "table": {
          "headers": [
            "Column",
            "What to write"
          ],
          "rows": [
            [
              "Per",
              "1, 2, 3 or OT"
            ],
            [
              "Time",
              "The time on the clock when the goal was scored"
            ],
            [
              "Goal #",
              "The scorer's number, as the referee reports it"
            ],
            [
              "Assist #",
              "Up to two; the last two players on the scoring team to touch the puck"
            ],
            [
              "Type",
              "EV even strength, PP power play, SH shorthanded, EN empty net"
            ]
          ]
        }
      },
      {
        "p": "Wait for the referee to come to the box and tell you the numbers. Do not write what you think you saw; the referee's report is the record."
      },
      {
        "h2": "Recording a penalty"
      },
      {
        "p": "Write the period, the team, the player's number, the infraction as the referee calls it, and the minutes. Then three times: when the penalty was called, when it starts and when it ends. Usually a penalty starts when it is called; it starts later only when the team already has two players in the box. A minor penalty ends early if the other team scores on the power play; cross out the end time and write the time of the goal."
      },
      {
        "h2": "Shots"
      },
      {
        "p": "Keep a tally of shots on goal for each team by period in the box at the top. A shot counts if it goes in or the goalie has to stop it. At the end of the game the goalie lines on page 2 are filled in from these: shots against, minus goals, is saves."
      },
      {
        "p": "In My-Team Sports the roster and schedule are on your team's own site, and a parent can post the score live so everyone who could not get to the rink can follow along."
      }
    ],
    "related": [
      {
        "href": "/blog/hockey-stat-sheet-template",
        "label": "Hockey Stat Sheet",
        "note": "Plus/minus, shots and a shot chart"
      },
      {
        "href": "/blog/hockey-line-chart-template",
        "label": "Hockey Line Chart",
        "note": "Lines and pairings"
      },
      {
        "href": "/blog/hockey-shift-chart-template",
        "label": "Hockey Shift Chart",
        "note": "Who is on the ice"
      },
      {
        "href": "/blog/live-scorekeeping-every-sport",
        "label": "Live Scorekeeping",
        "note": "Post the score for parents in real time"
      }
    ],
    "faqs": [
      {
        "q": "How do you fill out a hockey score sheet?",
        "a": "Before the game, write both rosters with numbers. During the game, record each goal with the period, clock time, scorer and assists as the referee reports them, and each penalty with the player, infraction, minutes and times. Keep a running tally of shots on goal by period."
      },
      {
        "q": "What do EV, PP, SH and EN mean on a hockey score sheet?",
        "a": "Even strength, power play, shorthanded and empty net. They describe the situation when the goal was scored."
      },
      {
        "q": "How many assists can be given on a goal?",
        "a": "Up to two: the last two players on the scoring team to touch the puck before the scorer, as long as the other team did not gain control in between."
      },
      {
        "q": "When does a penalty end early?",
        "a": "A minor penalty ends when the team on the power play scores. Major penalties and misconducts are served in full."
      }
    ]
  },
  {
    "slug": "baseball-score-sheet-template",
    "title": "Baseball Score Sheet Template (Free Printable PDF)",
    "description": "Free printable baseball score sheet, 2 pages: a real scorebook page with 12 batters, 7 innings, diamonds, box score and pitching line, plus a simple one-team sheet with the position numbers and symbols a first-time scorer needs.",
    "excerpt": "A scorebook page for the person who keeps the book and a simple sheet for the parent who got handed the clipboard, with the position numbers and symbols printed right on it.",
    "tag": "Baseball",
    "date": "2026-10-17",
    "readingTime": "6 min read",
    "keywords": [
      "baseball score sheet template",
      "printable baseball score sheet",
      "baseball scorebook sheet pdf",
      "baseball scoresheet printable",
      "youth baseball score sheet",
      "baseball scorecard template",
      "how to keep a baseball scorebook",
      "baseball scorekeeping symbols"
    ],
    "body": [
      {
        "p": "Every youth baseball game needs someone keeping the book, and most of the time it is a parent who has never done it. The league's official scorebook stays with the league, the one your team bought is in somebody's trunk, and by the fourth inning nobody is sure who has how many outs. This printable fixes that with two pages: a proper scorebook page with a diamond for every at-bat, and a simple one-team sheet with the position numbers and symbols printed on it so a first-timer can score a game without a lesson. Print one of each per game."
      },
      {
        "download": {
          "href": "/downloads/baseball-score-sheet.pdf",
          "label": "Baseball Score Sheet Template (printable PDF, 2 pages)",
          "note": "Page 1: 12 batters, 7 innings with a diamond in every box, AB/R/H/RBI/BB/K totals, runs by inning, pitching line. Page 2: one-team simple sheet, runs by inning, position numbers 1–9 and the scoring symbols. Free, no email required."
        }
      },
      {
        "h2": "Which page do you need?"
      },
      {
        "table": {
          "headers": [
            "Page",
            "Best for",
            "Who keeps it"
          ],
          "rows": [
            [
              "Scorebook page (page 1)",
              "The official book: every at-bat on a diamond, outs, runs, hits, the pitching line the coach wants after the game",
              "Whoever is keeping the book for the team — a parent who has done it a few times, or one who reads page 2 first"
            ],
            [
              "Simple sheet (page 2)",
              "Your own dugout: the batting order, what each kid did each inning, runs by inning for both teams",
              "Any parent, with no instructions, from the bleachers"
            ]
          ]
        }
      },
      {
        "h2": "First, learn the position numbers"
      },
      {
        "p": "Scorekeeping uses numbers instead of names for the fielders, and once you know them every symbol in the book makes sense. They are printed on page 2, but here they are: 1 pitcher, 2 catcher, 3 first base, 4 second base, 5 third base, 6 shortstop, 7 left field, 8 center field, 9 right field. A ground ball to the shortstop thrown to first is 6-3. A fly ball caught by the center fielder is F8. An error by the third baseman is E5. That is most of the book."
      },
      {
        "h2": "How to score an at-bat on the diamond"
      },
      {
        "p": "Each box on page 1 is one batter in one inning, and the little diamond inside it is the base paths. When the batter reaches base, draw the line from home to first and write how they got there under it (1B, BB, E6). As the runner advances, extend the line base by base. When they score, fill the diamond in — a filled diamond is a run, and the runs by inning row at the bottom is just a count of filled diamonds. When the batter makes an out, write the play in the box (K, 6-3, F8) and put the out number in the corner so you can see at a glance where you are in the inning."
      },
      {
        "table": {
          "headers": [
            "What happened",
            "What to write",
            "Then"
          ],
          "rows": [
            [
              "Single / double / triple / home run",
              "1B, 2B, 3B, HR under the line to the base reached",
              "Extend the line as the runner moves; fill the diamond when they score"
            ],
            [
              "Walk or hit by pitch",
              "BB or HBP",
              "Line to first"
            ],
            [
              "Strikeout",
              "K (swinging) or K-L (looking)",
              "Mark the out number"
            ],
            [
              "Fly out / ground out",
              "F8, 6-3, 4-3, 5-3",
              "Mark the out number; the first number is who fielded it"
            ],
            [
              "Error",
              "E5, E6 — the fielder who made it",
              "Line to the base reached; it is not a hit"
            ],
            [
              "Fielder's choice",
              "FC",
              "Batter is on, somebody else is out"
            ],
            [
              "End of inning",
              "A slash in the corner of the last box",
              "Start the next inning on the next column"
            ]
          ]
        }
      },
      {
        "h2": "The box score and the pitching line"
      },
      {
        "p": "At the end of the game, count across each row: at-bats, runs, hits, RBI, walks and strikeouts per batter go in the right-hand columns, and the totals row at the bottom should match the runs by inning. The pitching line is the part coaches actually ask for on Monday: innings pitched, hits, runs, earned runs, walks, strikeouts and the pitch count. If your league has pitch-count rules — most youth leagues do — that last column is the one that matters, and the pitch count tracker linked below has a slash-as-you-go strip so the number is right."
      },
      {
        "h2": "Common beginner mistakes"
      },
      {
        "ul": [
          "Forgetting to mark the out number. By the third out you will not remember whether the fly ball was the second or the third.",
          "Scoring an error as a hit. If a fielder should have made the play, it is an E, and the batting averages are wrong all season if you get this backwards.",
          "Losing the batting order after a substitution. Write the sub's name under the player they replaced in the same row — the row is the lineup spot, not the person.",
          "Not reconciling at the end of the inning. Runs scored that half-inning should equal the filled diamonds. Fix it now, not in the car."
        ]
      },
      {
        "h2": "Score it live instead"
      },
      {
        "p": "The sheet is for the book. My-Team Sports is for everyone who isn't at the field. The live Scorekeeper runs from your phone one at-bat at a time — single, walk, strikeout, groundout, with a tap on the field for where the ball went — and parents who open your team's site see the score, the inning and who is up as it happens. Every at-bat rolls into the Stats tab, so AB, R, H, HR, RBI and batting average add up over the season without anyone typing them in on Monday. Print the sheet for the official book, score it live for the grandparents."
      }
    ],
    "related": [
      {
        "href": "/blog/baseball-stat-sheet-template",
        "label": "Baseball Stat Sheet",
        "note": "Season totals and the formulas"
      },
      {
        "href": "/blog/baseball-pitch-count-tracker-template",
        "label": "Pitch Count Tracker",
        "note": "Slash-as-you-go strip, season log with rest days"
      },
      {
        "href": "/blog/baseball-lineup-card-template",
        "label": "Baseball Lineup Card",
        "note": "Batting order and positions by inning"
      },
      {
        "href": "/blog/baseball-scorekeeping-app",
        "label": "Baseball Scorekeeping App",
        "note": "Score live from your phone"
      },
      {
        "href": "/blog/softball-score-sheet-template",
        "label": "Softball Score Sheet",
        "note": "Same book, softball positions"
      }
    ],
    "faqs": [
      {
        "q": "How do you fill out a baseball score sheet?",
        "a": "Write the batting order down the left with positions. Each box is one batter in one inning. When the batter reaches base, draw the line to the base and write how (1B, BB, E6); extend the line as the runner advances and fill in the diamond when they score. When the batter makes an out, write the play (K, 6-3, F8) and the out number. At the end of each half-inning, write the runs in the runs-by-inning row."
      },
      {
        "q": "What do the numbers mean in baseball scorekeeping?",
        "a": "Each fielder has a number: 1 pitcher, 2 catcher, 3 first base, 4 second base, 5 third base, 6 shortstop, 7 left field, 8 center field, 9 right field. A play is written as the fielders who touched the ball, so 6-3 is shortstop to first base and F8 is a fly ball caught by the center fielder."
      },
      {
        "q": "What is the difference between K and a backwards K?",
        "a": "K is a strikeout swinging. A backwards K is a strikeout looking (called third strike). On this sheet, write K-L for looking so you don't have to draw the letter backwards."
      },
      {
        "q": "How many innings are on the sheet?",
        "a": "Seven, which covers Little League (6), most youth leagues (6 or 7) and high school (7). If a game goes to extras, use the simple sheet on page 2 as the overflow or print a second copy."
      },
      {
        "q": "Can a parent who has never kept score use this?",
        "a": "Yes — that is what page 2 is for. It has the position numbers and the common symbols printed on it, and the only instruction is to write what the batter did in the inning box and circle it if they scored."
      }
    ]
  },
  {
    "slug": "softball-score-sheet-template",
    "title": "Softball Score Sheet Template (Free Printable PDF)",
    "description": "Free printable softball score sheet, 2 pages: a scorebook page with 12 batters, 7 innings, diamonds, box score and pitching line, plus a simple one-team sheet with position numbers (including the 10th fielder) and scoring symbols.",
    "excerpt": "The scorebook page for whoever keeps the book and a simple sheet for the parent who didn't volunteer — with softball's ten position numbers and the symbols printed on it.",
    "tag": "Softball",
    "date": "2026-10-17",
    "readingTime": "5 min read",
    "keywords": [
      "softball score sheet template",
      "printable softball score sheet",
      "softball scorebook sheet pdf",
      "softball scoresheet printable",
      "youth softball score sheet",
      "fastpitch score sheet",
      "slow pitch softball score sheet",
      "softball scorekeeping symbols"
    ],
    "body": [
      {
        "p": "Softball games are seven innings, the lineup can carry a designated player and a flex, and in slow-pitch there is a tenth fielder — none of which the generic baseball sheet in the glove bag accounts for. This printable does. Page 1 is a real scorebook page with a diamond for every at-bat, seven innings, a box score and a pitching line. Page 2 is a simple one-team sheet with the position numbers and symbols printed on it, so the parent who got handed the clipboard can keep it without a lesson. Print one of each per game."
      },
      {
        "download": {
          "href": "/downloads/softball-score-sheet.pdf",
          "label": "Softball Score Sheet Template (printable PDF, 2 pages)",
          "note": "Page 1: 12 batters, 7 innings with a diamond in every box, AB/R/H/RBI/BB/K totals, runs by inning, pitching line. Page 2: one-team simple sheet, runs by inning, position numbers 1–10 and the scoring symbols. Free, no email required."
        }
      },
      {
        "h2": "Which page do you need?"
      },
      {
        "table": {
          "headers": [
            "Page",
            "Best for",
            "Who keeps it"
          ],
          "rows": [
            [
              "Scorebook page (page 1)",
              "The official book: every at-bat on a diamond, outs, runs, hits, the pitching line",
              "The team's book-keeper, or any parent who reads page 2 first"
            ],
            [
              "Simple sheet (page 2)",
              "Your dugout: batting order, what each kid did each inning, runs by inning for both teams",
              "Any parent, no instructions, from the bleachers"
            ]
          ]
        }
      },
      {
        "h2": "Softball's position numbers"
      },
      {
        "p": "Same as baseball for the first nine — 1 pitcher, 2 catcher, 3 first, 4 second, 5 third, 6 shortstop, 7 left, 8 center, 9 right — and in slow-pitch the fourth outfielder or short fielder is 10. A ground ball to the shortstop thrown to first is 6-3; a fly ball to the short fielder is F10. Fastpitch teams can ignore the 10 and the sheet still works."
      },
      {
        "h2": "DP and FLEX on the score sheet"
      },
      {
        "p": "If your lineup uses a designated player, the DP bats and the FLEX plays defense in the same lineup spot. On page 1, write both names in that row — DP on top, FLEX underneath — and score the DP's at-bats in the row. If the FLEX comes in to bat, draw a line across the row at that inning and keep scoring in the same row: the row is the lineup spot, not the person. That one habit prevents the most common softball scorebook mess, which is losing track of who is legally in the game after a re-entry."
      },
      {
        "h2": "How to score an at-bat"
      },
      {
        "table": {
          "headers": [
            "What happened",
            "What to write",
            "Then"
          ],
          "rows": [
            [
              "Single / double / triple / home run",
              "1B, 2B, 3B, HR under the line to the base reached",
              "Extend the line as the runner moves; fill the diamond on a run"
            ],
            [
              "Walk or hit by pitch",
              "BB or HBP",
              "Line to first"
            ],
            [
              "Strikeout",
              "K (swinging) or K-L (looking)",
              "Mark the out number"
            ],
            [
              "Fly out / ground out",
              "F8, 6-3, 4-3, 5-3",
              "Mark the out number"
            ],
            [
              "Error",
              "E5, E6",
              "Line to the base reached; not a hit"
            ],
            [
              "Sacrifice bunt / sacrifice fly",
              "SAC / SF",
              "Out number; no at-bat charged"
            ],
            [
              "End of inning",
              "A slash in the corner of the last box",
              "Next inning, next column"
            ]
          ]
        }
      },
      {
        "h2": "The pitching line"
      },
      {
        "p": "Softball pitchers throw more innings than baseball pitchers and most youth softball leagues limit innings rather than pitches, so the IP column is the one to keep carefully: a third of an inning per out, written as 3.1 or 3.2. Walks and strikeouts tell you how the pitcher's day actually went when the score doesn't."
      },
      {
        "h2": "Score it live instead"
      },
      {
        "p": "The sheet is for the book. My-Team Sports is for everyone who isn't at the field. The live Scorekeeper runs from your phone one at-bat at a time — single, walk, strikeout, groundout, with a tap on the field for where the ball went — and parents who open your team's site see the score, the inning and who is up as it happens. Every at-bat rolls into the Stats tab, so AB, R, H, HR, RBI and batting average add up over the season by themselves."
      }
    ],
    "related": [
      {
        "href": "/blog/softball-stat-sheet-template",
        "label": "Softball Stat Sheet",
        "note": "Season totals and the formulas"
      },
      {
        "href": "/blog/softball-lineup-card-template",
        "label": "Softball Lineup Card",
        "note": "Batting order with DP/FLEX rows"
      },
      {
        "href": "/blog/baseball-score-sheet-template",
        "label": "Baseball Score Sheet",
        "note": "Same book, nine positions"
      },
      {
        "href": "/blog/softball-scorekeeping-app",
        "label": "Softball Scorekeeping App",
        "note": "Score live from your phone"
      },
      {
        "href": "/blog/baseball-depth-chart-template",
        "label": "Baseball & Softball Depth Chart",
        "note": "Who covers when a kid is out"
      }
    ],
    "faqs": [
      {
        "q": "How do you keep score in softball?",
        "a": "The same way as baseball: each box is one batter in one inning, draw the line to the base reached and write how (1B, BB, E6), extend the line as the runner advances, fill the diamond on a run, and write the play and out number on an out (K, 6-3, F8). Softball adds a tenth fielder in slow-pitch and the DP/FLEX lineup rule."
      },
      {
        "q": "What is position 10 in softball?",
        "a": "The short fielder or fourth outfielder in slow-pitch softball. A fly ball caught there is F10. Fastpitch plays nine fielders, so the 10 is simply unused."
      },
      {
        "q": "How do you score the DP and FLEX?",
        "a": "They share one lineup spot. Write both names in that row, score the DP's at-bats there, and if the FLEX comes in to bat keep scoring in the same row from that inning on. The row belongs to the lineup spot, not the player."
      },
      {
        "q": "How many innings does the sheet have?",
        "a": "Seven, the standard for fastpitch, slow-pitch and high school. For extra innings use page 2 as an overflow or print a second copy."
      },
      {
        "q": "Is this different from the baseball score sheet?",
        "a": "The grid is the same. The softball version adds the tenth position, the DP/FLEX note, and the innings-pitched emphasis on the pitching line. Use whichever matches the game you are scoring."
      }
    ]
  },
  {
    "slug": "baseball-pitch-count-tracker-template",
    "title": "Baseball Pitch Count Tracker Template (Free Printable PDF)",
    "description": "Free printable pitch count tracker, 2 pages: a game pitching chart with a slash-as-you-go strip to 110 for four pitchers, and a season pitch log with your league's limits and rest days so no kid pitches before he's eligible.",
    "excerpt": "A game chart where you slash one number per pitch so the count is never a guess, and a season log that answers the only question that matters: who can pitch Saturday.",
    "tag": "Baseball",
    "date": "2026-10-17",
    "readingTime": "6 min read",
    "keywords": [
      "pitch count tracker template",
      "printable pitch count sheet",
      "baseball pitch count chart pdf",
      "youth baseball pitch count log",
      "pitching chart template",
      "little league pitch count tracker",
      "pitch count rest days chart",
      "baseball pitching log printable"
    ],
    "body": [
      {
        "p": "Every youth league now has pitch-count rules, and every coach has been asked mid-game how many pitches his kid has thrown and had to guess. This printable ends the guessing. Page 1 is a game pitching chart for up to four pitchers, each with a strip of numbers from 1 to 110: slash one per pitch, and the last slashed number is the count, the same trick a basketball running score uses. Page 2 is a season log — one row per outing with the limit, the rest days required and the date the pitcher is eligible again — plus a table to copy your league's limits into, because Little League, PONY, Cal Ripken, USSSA and high school all differ."
      },
      {
        "download": {
          "href": "/downloads/baseball-pitch-count-tracker.pdf",
          "label": "Pitch Count Tracker (printable PDF, 2 pages)",
          "note": "Page 1: four pitchers, pitches by inning, total, batters faced, K/BB/H/R, strikes, and a 1–110 slash strip each, plus an after-the-game box for rest days. Page 2: your league's limits table and a 26-row season pitch log with eligible-again dates. Free, no email required."
        }
      },
      {
        "h2": "How to use the game chart"
      },
      {
        "p": "Before the first pitch, write the league limit for each pitcher's age in the Max today box. During the game, slash the next number on that pitcher's strip on every pitch — balls, strikes, foul balls, everything except warm-ups. At the end of each inning, write that inning's pitches in the inning box and the running total in the Total box. When the strip gets within ten of the limit, the coach knows before the umpire does, and the pitcher is pulled between batters instead of mid-count."
      },
      {
        "table": {
          "headers": [
            "Box",
            "What goes in it",
            "Why"
          ],
          "rows": [
            [
              "Max today",
              "The league limit for this pitcher's age",
              "The number the whole chart exists to protect"
            ],
            [
              "Pitches by inning",
              "Count from the strip at the end of each inning",
              "Shows the inning that got away — 28 pitches in the 3rd is the story of the game"
            ],
            [
              "BF / K / BB / H / R",
              "Batters faced and the results",
              "Walks per inning tells you more than runs"
            ],
            [
              "Strikes %",
              "Strikes ÷ total pitches",
              "Under 55% and the pitcher is working too hard for every out"
            ],
            [
              "After the game",
              "Pitches today, rest days required, eligible date",
              "Copies straight to the season log"
            ]
          ]
        }
      },
      {
        "h2": "Why the league-limits table is blank"
      },
      {
        "p": "Because the numbers are not the same anywhere. Little League's daily maximums and rest-day thresholds are different from PONY's, USSSA sets its own, high school rules vary by state, and most leagues change something every year or two. A sheet with last season's Little League numbers printed on it is wrong for most teams reading it, and a wrong rest-day number is worse than none. So page 2 has a table with the right columns — age group, daily max, the pitch thresholds for 0 through 4 days of rest, weekly max — and you copy your league's rules into it once at the start of the season. Five minutes, and then every coach on the staff is working from the same card."
      },
      {
        "h2": "The season log is the part that keeps you out of trouble"
      },
      {
        "p": "One row per outing: date, opponent, pitcher, pitches, limit, rest days, eligible again on. Fill in the eligible date the night of the game, and the Saturday question — who can pitch — becomes a glance at the right-hand column. The log also makes the pattern visible: the kid who has thrown 85, 80 and 90 in three consecutive weeks is not hurt yet, but the log is how you notice before he is."
      },
      {
        "ul": [
          "Count every pitch, including the ones that come after a time-out or a mound visit. Warm-up pitches between innings do not count.",
          "A pitcher who reaches the limit mid-batter may finish that batter under most rulebooks. Check yours; then write the final count, not the limit.",
          "Catching after pitching has its own rules in many leagues (a pitcher over a certain count may not catch the rest of the day). Note it on the chart before moving a kid behind the plate.",
          "Keep the charts. If a parent, a league official or an opposing coach asks, the slashed strip is the record."
        ]
      },
      {
        "h2": "Track the rest of the game live"
      },
      {
        "p": "The pitch count stays on paper — it has to be in the dugout, in a hand, every pitch. Everything else can go on your team's site. My-Team Sports scores the game live from a phone one at-bat at a time, parents follow along without an app, and the hitting stats add up over the season on their own. The lineup card and depth chart below are built to sit next to this one on the clipboard."
      }
    ],
    "related": [
      {
        "href": "/blog/baseball-score-sheet-template",
        "label": "Baseball Score Sheet",
        "note": "The scorebook page with a pitching line"
      },
      {
        "href": "/blog/baseball-depth-chart-template",
        "label": "Baseball & Softball Depth Chart",
        "note": "Pitching staff box with rest days"
      },
      {
        "href": "/blog/baseball-lineup-card-template",
        "label": "Baseball Lineup Card",
        "note": "Batting order, positions by inning"
      },
      {
        "href": "/blog/youth-baseball-practice-plan",
        "label": "Baseball Practice Plan",
        "note": "90 minutes, three stations"
      }
    ],
    "faqs": [
      {
        "q": "How do you keep track of pitch counts?",
        "a": "Slash one number on the pitcher's strip for every pitch thrown — balls, strikes and fouls, but not warm-ups. The last slashed number is the count. Write the per-inning pitches at the end of each inning and the total after the game, then copy the total, rest days and eligible date to the season log."
      },
      {
        "q": "Why doesn't the sheet have the Little League pitch count limits printed on it?",
        "a": "Because leagues differ and change their rules. Little League, PONY, Cal Ripken, USSSA and state high-school associations all set different daily limits and rest-day thresholds. The sheet has a table with the right columns for you to copy your league's current rules into, so the numbers your coaches use are the ones that apply to your team."
      },
      {
        "q": "Do warm-up pitches count toward the pitch count?",
        "a": "No. Pitches between innings and before entering the game are not counted under the common rulebooks. Every pitch to a batter counts, including foul balls and pitches thrown after a mound visit."
      },
      {
        "q": "Can a pitcher finish the batter after reaching the limit?",
        "a": "Under most youth rulebooks, yes — a pitcher who reaches the daily maximum mid-at-bat may finish that batter. Record the actual number of pitches thrown, not the limit, and apply the rest days to that number."
      },
      {
        "q": "How many pitchers fit on the game chart?",
        "a": "Four per page, each with their own 1–110 strip. If you use five pitchers in a game, print a second copy for the extra arms."
      }
    ]
  },
  {
    "slug": "volleyball-score-sheet-template",
    "title": "Volleyball Score Sheet Template (Free Printable PDF)",
    "description": "Free printable volleyball score sheet, 2 pages: five sets with running score to 25 (15 in set 5) for both teams, timeouts, substitutions and starting rotations, plus a simple one-team sheet with serving tallies for the parent in the bleachers.",
    "excerpt": "Five sets, both teams, running score, timeouts and subs on one page for the table — and a simple one-team page with serving tallies for whoever is keeping it from the stands.",
    "tag": "Volleyball",
    "date": "2026-10-17",
    "readingTime": "5 min read",
    "keywords": [
      "volleyball score sheet template",
      "printable volleyball score sheet",
      "volleyball scoresheet pdf",
      "volleyball scoring sheet",
      "youth volleyball score sheet",
      "club volleyball score sheet printable",
      "volleyball running score sheet",
      "simple volleyball score sheet"
    ],
    "body": [
      {
        "p": "The official volleyball scoresheet is a dense form built for certified scorers, and the flip-chart on the table is one bumped elbow from being wrong. Youth and club matches need something in between: a sheet a parent can keep that still settles arguments. This printable has two pages. Page 1 is for the table: five sets, both teams, a running score to 25 for each (15 for the fifth), two timeout boxes and six substitution boxes per team per set, the starting rotation for every set, and a set-score summary. Page 2 is the simple version for your own bench, with a serving tally per player."
      },
      {
        "download": {
          "href": "/downloads/volleyball-score-sheet.pdf",
          "label": "Volleyball Score Sheet Template (printable PDF, 2 pages)",
          "note": "Page 1: 5 sets × both teams, running score 1–25 (set 5 to 15), 2 timeouts and 6 subs per team per set, starting rotation I–VI plus libero by set, set-score summary. Page 2: one-team sheet, running score to 30 per set, serving tally with aces and errors by player. Free, no email required."
        }
      },
      {
        "h2": "Which page do you need?"
      },
      {
        "table": {
          "headers": [
            "Page",
            "Best for",
            "Who keeps it"
          ],
          "rows": [
            [
              "Table sheet (page 1)",
              "Both teams: the running score that settles disputes, timeouts and subs for the ref, rotations for the coach",
              "Whoever is at the table — a parent with a one-minute explanation"
            ],
            [
              "Simple sheet (page 2)",
              "Your bench: the score of every set, who served, aces and errors",
              "An assistant, an injured player, a parent in the bleachers"
            ]
          ]
        }
      },
      {
        "h2": "How to keep the running score"
      },
      {
        "p": "Every rally ends in a point under rally scoring, so every rally gets a slash: when a team wins the rally, cross out the next number in that team's row. The last crossed-out number is the score, and nobody adds anything during the set. Sets go to 25 and must be won by two, which is why the strip has room past 25 on page 2; if a set runs long on page 1, keep slashing in the margin and write the final in the summary. The fifth set goes to 15."
      },
      {
        "h2": "Timeouts, substitutions and the rotation"
      },
      {
        "p": "Each team gets two timeouts per set — tick a TO box when one is called, and the coach who knows the other team has none left plays the last three points differently. Substitutions are limited per set in most leagues (twelve under high-school rules, six under USAV for many age groups, so check yours); tick a SUBS box per substitution and say the count out loud when a team gets close. The starting rotation grid is for the coach, not the ref: write the six starters by position (I is right back, the server, around to VI) and the libero for each set, and the question of whether the rotation was right at the start of set three has an answer."
      },
      {
        "table": {
          "headers": [
            "Situation",
            "What to mark",
            "Why it matters"
          ],
          "rows": [
            [
              "Rally won",
              "Slash the next number for that team",
              "Score is always the last slashed number"
            ],
            [
              "Timeout",
              "Tick a TO box for that team",
              "Two per set; knowing they are gone changes the end of the set"
            ],
            [
              "Substitution",
              "Tick a SUBS box for that team",
              "Limits are per set; the sixth or twelfth is the last one"
            ],
            [
              "Set over",
              "Write both scores and tick W for the winner",
              "The summary row shows the match at a glance"
            ],
            [
              "New set",
              "Fill the starting rotation grid for both teams",
              "Rotation errors are caught before the first serve, not after"
            ]
          ]
        }
      },
      {
        "h2": "The simple sheet, for the bench"
      },
      {
        "p": "Page 2 keeps only what your own team needs: a running score to 30 for us and them in every set, and a serving table with a box per player per set. Write an A in the box for an ace and an E for a service error when it happens and leave a tally mark for every other serve. At the end of the match the serving table is the honest version of the game: a team that gave away eight points on serve errors did not lose to a better team."
      },
      {
        "h2": "Score it live instead"
      },
      {
        "p": "The sheet is for the table. My-Team Sports is for everyone who isn't in the gym. The live scoreboard runs from your phone a point at a time, set by set, and parents who open your team's site see the score as it happens without an app. Kills, assists, digs, blocks and aces go in the Stats tab after the match and add up over the season. Print the sheet for the table, score it live for the family that couldn't make the drive."
      }
    ],
    "related": [
      {
        "href": "/blog/volleyball-lineup-sheet-template",
        "label": "Volleyball Lineup Sheet",
        "note": "Rotations and serving order by set"
      },
      {
        "href": "/blog/volleyball-stat-sheet-template",
        "label": "Volleyball Stat Sheet",
        "note": "Kills, digs, aces, blocks by player"
      },
      {
        "href": "/blog/volleyball-rotation-explained",
        "label": "Volleyball Rotation Explained",
        "note": "Positions I–VI and who moves where"
      },
      {
        "href": "/blog/volleyball-tryout-evaluation-form",
        "label": "Volleyball Tryout Evaluation Form",
        "note": "Eight skills, same scale for everyone"
      }
    ],
    "faqs": [
      {
        "q": "How do you fill out a volleyball score sheet?",
        "a": "Write the starting rotation for both teams before the set. When a team wins a rally, slash the next number in that team's running score. Tick a TO box per timeout and a SUBS box per substitution. When the set ends, write both scores in the summary and tick the winner. Start the next set on the next block."
      },
      {
        "q": "What is a running score in volleyball?",
        "a": "A row of numbers 1 to 25 for each team. Every rally won crosses out the next number, so the last crossed-out number is always the score. It means nobody has to add during the set and the sheet beats the flip-chart when they disagree."
      },
      {
        "q": "How many points is a volleyball set?",
        "a": "Sets one through four go to 25, win by two. A deciding fifth set goes to 15, win by two. Some youth leagues play best-of-three with a 15-point third set; the sheet works the same way."
      },
      {
        "q": "How many substitutions are allowed per set?",
        "a": "It depends on the rulebook: twelve per set under NFHS high-school rules, and six per set under USAV rules for many age groups (some divisions allow more). Check your league and use the SUBS boxes to count."
      },
      {
        "q": "Can a parent keep this score sheet?",
        "a": "Yes. Page 2 needs one instruction: slash a number when we win the rally. Page 1 takes about a minute to explain and is the one to use at the table."
      }
    ]
  },
  {
    "slug": "volleyball-tryout-evaluation-form",
    "title": "Volleyball Tryout Evaluation Form (Free Printable PDF)",
    "description": "Free printable volleyball tryout evaluation form: one player, eight skills on a 1–5 scale — serving, serve receive, setting, attacking, blocking, defense, athleticism, coachability — with a roster/bubble/develop recommendation and a summary grid for the whole tryout.",
    "excerpt": "One form per player, eight skills, the same scale for everyone, and a summary grid so the roster decision is a sort instead of an argument.",
    "tag": "Volleyball",
    "date": "2026-10-17",
    "readingTime": "5 min read",
    "keywords": [
      "volleyball tryout evaluation form",
      "volleyball tryout sheet printable",
      "volleyball tryout score sheet pdf",
      "volleyball tryout rubric",
      "club volleyball tryout evaluation",
      "volleyball player evaluation form",
      "youth volleyball tryout form",
      "volleyball skills assessment sheet"
    ],
    "body": [
      {
        "p": "The hardest conversation in club volleyball isn't with a player — it's with a parent who wants to know why her daughter made the second team. If the answer is a form with eight numbers on it that every evaluator used the same way, the conversation is short. If the answer is a feeling, it isn't. This printable is that form: one player per page, eight skills rated 1 to 5 with a note on what to watch for, a total out of 40, a roster/bubble/develop recommendation, and a second page with a summary grid for the whole tryout so the decision is a sort, not a debate."
      },
      {
        "download": {
          "href": "/downloads/volleyball-tryout-evaluation.pdf",
          "label": "Volleyball Tryout Evaluation Form (printable PDF, 2 pages)",
          "note": "Page 1: one player, eight skills with 1–5 boxes and a watch-for cue, notes column, total /40, roster/bubble/develop boxes, notes and scrimmage lines. Page 2: 26-row summary grid with every skill, total and decision. Free, no email required."
        }
      },
      {
        "h2": "The eight things to rate"
      },
      {
        "table": {
          "headers": [
            "Skill",
            "Watch for",
            "Not this"
          ],
          "rows": [
            [
              "Serving",
              "Consistent, in, hits a zone when asked",
              "One ace in warm-ups"
            ],
            [
              "Serve receive / passing",
              "Platform early, feet move first, ball to target",
              "Whether the one ball she shanked landed"
            ],
            [
              "Setting",
              "Quiet hands, location, decision speed",
              "Height alone"
            ],
            [
              "Attacking",
              "Approach timing, full arm swing, sees the block",
              "Kill count in a drill with no block"
            ],
            [
              "Blocking",
              "Footwork along the net, hands pressed over, closes with the partner",
              "Vertical alone"
            ],
            [
              "Defense / digging",
              "Reads the hitter, stays low, plays the ball up",
              "Diving for show"
            ],
            [
              "Athleticism",
              "Vertical, lateral speed, recovers after the play",
              "Size"
            ],
            [
              "Coachability / effort",
              "Listens, chases balls nobody else does, resets after errors",
              "Being loud"
            ]
          ]
        }
      },
      {
        "h2": "Run the tryout so the numbers mean something"
      },
      {
        "p": "The form is only as fair as the tryout underneath it. Number every player with tape or pinnies so evaluators write numbers, not names they half-remember. Run the same stations in the same order for every group — serving to zones, serve receive off a coach, setting off a toss, hitting against a block, a defense drill, then scrimmage — and have two evaluators rate every player independently before comparing. The kids the two sheets disagree on are the ones to watch in the scrimmage; the ones both sheets agree on are already decided."
      },
      {
        "ul": [
          "Rate the skill, not the result. A clean platform that sends one ball long is a 4. A lucky shank that lands is a 2.",
          "Use the whole scale. If every player is a 3 or a 4, the grid can't sort anything.",
          "Write one line in the notes column for every player. Three weeks from now, the number alone will not remind you why.",
          "Rate coachability last, after the scrimmage, when you have seen a player make an error and watched what happened next."
        ]
      },
      {
        "h2": "After the last whistle"
      },
      {
        "p": "Copy each player's eight numbers and total onto the summary grid on page 2, sort by total, and make the easy calls first — the top group and the clear cuts. The middle is where the notes column and the second evaluator's grid earn their keep. Write the decision in the last column (R roster, B bubble, D develop) and keep every form: the parent call goes better when you can say what you saw, in order, with numbers."
      },
      {
        "h2": "Roster picked — now put it somewhere"
      },
      {
        "p": "The day after tryouts, the real season admin starts. With My-Team Sports you paste the roster in, the schedule and gym addresses go on one page parents actually open, the live scoreboard runs from your phone set by set, and kills, digs, aces and blocks add up over the season. No app for parents to install, no account for them to create. The lineup and rotation sheets below are built for the first practice."
      }
    ],
    "related": [
      {
        "href": "/blog/volleyball-practice-plan-template",
        "label": "Volleyball Practice Plan",
        "note": "The first week after tryouts"
      },
      {
        "href": "/blog/volleyball-lineup-sheet-template",
        "label": "Volleyball Lineup Sheet",
        "note": "Rotations and serving order"
      },
      {
        "href": "/blog/volleyball-score-sheet-template",
        "label": "Volleyball Score Sheet",
        "note": "Five sets, both teams, one page"
      },
      {
        "href": "/blog/basketball-tryout-evaluation-form",
        "label": "Basketball Tryout Evaluation Form",
        "note": "Same form, different sport"
      }
    ],
    "faqs": [
      {
        "q": "What should a volleyball tryout evaluation include?",
        "a": "The core skills — serving, serve receive, setting, attacking, blocking and defense — plus athleticism and coachability, each on the same numeric scale with a short cue for what to watch. A total, a recommendation and a notes line make the form useful after the tryout, not just during it."
      },
      {
        "q": "How do you score a volleyball tryout fairly?",
        "a": "Same stations in the same order for every group, players numbered not named, two evaluators rating independently, the skill rated rather than the result, and the whole 1–5 scale used. Then sort the summary grid and discuss only the middle."
      },
      {
        "q": "What is the 1–5 scale?",
        "a": "1 is not yet able to perform the skill in a drill, 3 is performs it in a drill but not reliably under pressure, 5 is performs it in a scrimmage against resistance. Define it out loud for the evaluators before the first station so a 3 means the same thing on every sheet."
      },
      {
        "q": "How many players fit on the summary grid?",
        "a": "Twenty-six rows per page. For a larger tryout, print one grid per age group or per court."
      },
      {
        "q": "Can I use this for school tryouts as well as club?",
        "a": "Yes. The skills are the same; only the recommendation labels change. Cross out roster/bubble/develop and write varsity/JV/cut if that is the decision you are making."
      }
    ]
  },
  {
    "slug": "baseball-tryout-evaluation-form",
    "title": "Baseball Tryout Evaluation Form (Free Printable PDF)",
    "description": "Free printable baseball and softball tryout evaluation form: one player, eight skills on a 1–5 scale — hitting, bat speed, fielding, throwing, speed, pitching, catching, coachability — with a roster recommendation and a summary grid for the whole tryout.",
    "excerpt": "One form per player, eight skills, the same scale for every evaluator, and a summary grid so the roster is a sort instead of a meeting. Works for baseball and softball.",
    "tag": "Baseball",
    "date": "2026-10-17",
    "readingTime": "5 min read",
    "keywords": [
      "baseball tryout evaluation form",
      "baseball tryout sheet printable",
      "youth baseball tryout evaluation pdf",
      "softball tryout evaluation form",
      "baseball player evaluation form",
      "little league tryout evaluation sheet",
      "baseball tryout rubric",
      "baseball skills assessment form"
    ],
    "body": [
      {
        "p": "Baseball tryouts are the one day a year when a coach has to compare forty kids he has mostly never seen, in an hour, in cold weather, and then explain the result to their parents. The form is what makes that defensible. One player per page, eight skills rated 1 to 5 with a cue for what to watch, a line for the speed times, a total out of 40, a roster/bubble/develop recommendation, and a second page with a summary grid for the whole tryout. It works for baseball and softball — the skills are the same, only the arc of the pitch changes."
      },
      {
        "download": {
          "href": "/downloads/baseball-tryout-evaluation.pdf",
          "label": "Baseball & Softball Tryout Evaluation Form (printable PDF, 2 pages)",
          "note": "Page 1: one player, eight skills with 1–5 boxes and a watch-for cue, home-to-first and 60-yard time lines, notes, total /40, roster/bubble/develop boxes, scrimmage lines. Page 2: 26-row summary grid with every skill, total and decision. Free, no email required."
        }
      },
      {
        "h2": "The eight things to rate"
      },
      {
        "table": {
          "headers": [
            "Skill",
            "Watch for",
            "Not this"
          ],
          "rows": [
            [
              "Hitting",
              "Balance, contact, swings at strikes and takes balls",
              "Home runs off a 40 mph machine"
            ],
            [
              "Bat speed / power",
              "Barrel speed, drives the ball, hits it hard the other way",
              "Size"
            ],
            [
              "Fielding",
              "Glove out front, feet move to the ball, clean exchange",
              "One diving play"
            ],
            [
              "Throwing",
              "Accuracy first, then arm strength; crow-hop on long throws",
              "Velocity on a cold arm"
            ],
            [
              "Speed",
              "Home-to-first time, 60-yard time — write both on the form",
              "Looking fast"
            ],
            [
              "Pitching (if tried)",
              "Throws strikes, repeats the delivery, keeps composure after a walk",
              "Radar gun readings at twelve"
            ],
            [
              "Catching (if tried)",
              "Receives quietly, blocks, pop time, wants to be back there",
              "Only the arm"
            ],
            [
              "Coachability / effort",
              "Listens, hustles between stations, resets after an error",
              "Volume"
            ]
          ]
        }
      },
      {
        "h2": "Run the tryout so the numbers mean something"
      },
      {
        "p": "Number every player with tape and have evaluators write numbers, not names. Run the same stations in the same order for every group: a timed run (home to first, then 60 yards), infield ground balls with throws to first, outfield fly balls with throws to a cutoff, batting practice off a machine or a coach at a consistent speed, then pitchers and catchers who want to try it. Finish with a short scrimmage if there is time, because the scrimmage is where coachability and game sense show up. Two evaluators rate every player independently before comparing; the ones they disagree on are the ones to talk about."
      },
      {
        "ul": [
          "Rate throwing on mechanics and accuracy, not velocity. Arms grow; bad habits stay.",
          "Write the speed times on the form. A time is a number nobody argues with.",
          "Use the whole scale. A tryout where every kid is a 3 has sorted nothing.",
          "Rate pitching and catching only for kids who tried out for them; leave the box blank otherwise and total out of 30."
        ]
      },
      {
        "h2": "After the last whistle"
      },
      {
        "p": "Copy each player's numbers to the summary grid on page 2, sort by total, and make the easy calls first. The middle of the grid is where the notes column, the second evaluator's sheet and the scrimmage decide it. Write R, B or D in the decision column and keep every form — when a parent asks why, you will have eight numbers, two times and a sentence you wrote while watching."
      },
      {
        "h2": "Roster picked — now put it somewhere"
      },
      {
        "p": "The day after tryouts the season admin starts: the roster, the schedule, the field addresses, the rainout messages. With My-Team Sports you paste the roster in, the schedule goes on one page parents actually open, the game is scored live from a phone one at-bat at a time, and AB, hits, RBI and batting average add up over the season without a spreadsheet. No app for parents to install. The lineup card, depth chart and practice plan below are built for the first week."
      }
    ],
    "related": [
      {
        "href": "/blog/baseball-tryout-plan-template",
        "label": "Baseball Tryout Plan",
        "note": "The two-hour schedule to run it"
      },
      {
        "href": "/blog/youth-baseball-practice-plan",
        "label": "Baseball Practice Plan",
        "note": "90 minutes, three stations, printable"
      },
      {
        "href": "/blog/baseball-lineup-card-template",
        "label": "Baseball Lineup Card",
        "note": "Batting order and positions by inning"
      },
      {
        "href": "/blog/baseball-depth-chart-template",
        "label": "Baseball & Softball Depth Chart",
        "note": "Three deep at every position"
      },
      {
        "href": "/blog/basketball-tryout-evaluation-form",
        "label": "Basketball Tryout Evaluation Form",
        "note": "Same form, different sport"
      }
    ],
    "faqs": [
      {
        "q": "What should a baseball tryout evaluation form include?",
        "a": "Hitting, bat speed, fielding, throwing, speed, pitching and catching (for the kids who try them), and coachability, each on the same 1–5 scale with a cue for what to watch. Add the home-to-first and 60-yard times, a total, a recommendation and a notes line."
      },
      {
        "q": "How do you run a fair youth baseball tryout?",
        "a": "Same stations in the same order for every group, players numbered, two evaluators rating independently, times written down, and the skill rated rather than one lucky result. Then sort the summary grid and spend the discussion on the middle."
      },
      {
        "q": "Does this work for softball tryouts?",
        "a": "Yes. The eight skills are the same for softball; use the same form and the same scale. The only difference is what pitching looks like at the station."
      },
      {
        "q": "What is a good home-to-first time for youth baseball?",
        "a": "It depends on age, and the point of writing the time on the form is to compare players in the same tryout, not to a chart. Within an age group, the fastest third and slowest third will be obvious once the times are on the grid."
      },
      {
        "q": "How many players fit on the summary grid?",
        "a": "Twenty-six rows per page. For a larger tryout, print one grid per age group or per field."
      }
    ]
  },
  {
    "slug": "basketball-score-sheet-template",
    "title": "Basketball Score Sheet Template (Free Printable PDF)",
    "description": "Free printable basketball score sheet, 2 pages: both teams on one page with running score to 100, player fouls, team fouls, timeouts and quarter scores, plus a simple one-team sheet a parent can keep.",
    "excerpt": "Two score sheets in one printable: the full both-teams page with running score, fouls and timeouts for the table, and a simple one-team page for whoever got handed the clipboard.",
    "tag": "Basketball",
    "date": "2026-10-07",
    "readingTime": "5 min read",
    "keywords": [
      "basketball score sheet template",
      "printable basketball score sheet",
      "basketball score sheet pdf",
      "basketball scoresheet",
      "basketball scorebook sheet printable",
      "youth basketball score sheet",
      "basketball running score sheet"
    ],
    "body": [
      {
        "p": "Every youth basketball game needs a score sheet and almost nobody arrives with one. The league's official book stays with the league, the gym's scoreboard resets when a kid leans on the button, and at the end of the game two coaches disagree about the score. This printable fixes that with two pages: a full score sheet with both teams, a running score to 100, player and team fouls, timeouts and quarter scores, and a simpler one-team sheet for the parent who has never kept score before. Print one of each per game."
      },
      {
        "download": {
          "href": "/downloads/basketball-score-sheet.pdf",
          "label": "Basketball Score Sheet Template (printable PDF, 2 pages)",
          "note": "Page 1: both teams, 12 players each with 5 foul boxes, running score 1–100 per team, quarter scores, team fouls per quarter, timeouts. Page 2: one-team simple sheet with points by quarter. Free, no email required."
        }
      },
      {
        "h2": "Which page do you need?"
      },
      {
        "table": {
          "headers": [
            "Page",
            "Best for",
            "Who keeps it"
          ],
          "rows": [
            [
              "Full score sheet (page 1)",
              "The scorer's table: both rosters, every foul, the running score that settles arguments, team fouls for the bonus, timeouts left",
              "Whoever sits at the table — a parent with 30 seconds of instruction"
            ],
            [
              "Simple sheet (page 2)",
              "Your own bench: who scored how much each quarter, who is in foul trouble, running score for your team and theirs",
              "An assistant, an injured player, or the coach between timeouts"
            ]
          ]
        }
      },
      {
        "h2": "How to keep the running score"
      },
      {
        "p": "The running score is the whole trick, and it is why official scorebooks look the way they do. Every time a team scores, slash the next number in that team's row: a two-point basket crosses out two numbers, a free throw crosses out one. The last number slashed is the score. You never add anything up during the game, you never lose count, and if the scoreboard and the sheet disagree the sheet wins because it has a mark for every point."
      },
      {
        "p": "Next to the basket, put the player's points in the PTS column as a tally. At the end of the game the tallies in the PTS column must equal the last slashed number in the running score. If they don't, somebody scored a basket that didn't get credited, and that is a thirty-second fix at halftime instead of a mystery on Monday."
      },
      {
        "h2": "Fouls, the bonus, and timeouts"
      },
      {
        "p": "Each player has five boxes. Tick one per foul; when the fifth box is ticked the player is done, and the person keeping the sheet should say so out loud, because referees forget. Team fouls go in the quarter boxes below: in most youth leagues the fifth team foul in a quarter puts the other team in the bonus (two free throws on every foul), and the coach who knows the count is the coach who stops fouling at four. Timeouts are the boxes nobody tracks until the last minute, when it matters most; tick them as they are called."
      },
      {
        "table": {
          "headers": [
            "Situation",
            "What to mark",
            "Why it matters"
          ],
          "rows": [
            [
              "Made basket",
              "Slash 2 (or 3) numbers in the running score, tally in PTS",
              "Score is always the last slashed number"
            ],
            [
              "Free throw made",
              "Slash 1 number, tally 1 in PTS",
              "Same rule, one point"
            ],
            [
              "Personal foul",
              "Tick the next box for that player, tick the team-foul box for the quarter",
              "Five = out; team's fifth per quarter = bonus"
            ],
            [
              "Timeout",
              "Tick full or 30-second for that team",
              "Knowing you have none left changes the last play"
            ],
            [
              "End of quarter",
              "Write the quarter score in the box",
              "Shows which quarter the game turned"
            ]
          ]
        }
      },
      {
        "h2": "The simple sheet, for the bench"
      },
      {
        "p": "Page 2 drops everything the table needs and keeps what the bench needs: one team, fourteen rows, five foul boxes, points by quarter, and both running scores. Hand it to an assistant with one sentence: tally the points in the quarter box as they happen. At the end of the quarter the totals go across, and you know at a glance who is carrying the scoring and who has three fouls before halftime. The quarter columns are the useful part. A kid who scores eight in the first and nothing after is a different conversation than a kid who scores two a quarter."
      },
      {
        "h2": "Score it live instead"
      },
      {
        "p": "The sheet is for the table. My-Team Sports is for everyone who isn't in the gym. The live basketball scoreboard runs from your phone with 1, 2 and 3-point buttons, period by period, and parents who open your team's site see the score as it happens. Points credited to a player go straight into the Stats tab, where points, rebounds, assists, steals and blocks add up over the season. Print the sheet for the official book, score it live for the family in the car."
      }
    ],
    "related": [
      {
        "href": "/blog/basketball-stat-sheet-template",
        "label": "Basketball Stat Sheet",
        "note": "Twelve stats, tally marks, season totals page"
      },
      {
        "href": "/blog/basketball-live-scoreboard-app",
        "label": "Basketball Live Scoreboard",
        "note": "Score the game from your phone"
      },
      {
        "href": "/blog/basketball-rotation-chart",
        "label": "Basketball Rotation Chart",
        "note": "Fair minutes, planned before tipoff"
      },
      {
        "href": "/blog/basketball-shot-chart-template",
        "label": "Basketball Shot Chart",
        "note": "Where the points came from"
      }
    ],
    "faqs": [
      {
        "q": "How do you fill out a basketball score sheet?",
        "a": "Write both rosters with jersey numbers before tipoff. When a team scores, slash the next number(s) in that team's running score and tally the points next to the player. Tick a foul box for the player and the team-foul box for the quarter on every personal foul. Tick timeouts as they are called and write each quarter's score in the quarter box at the break."
      },
      {
        "q": "What is a running score in basketball?",
        "a": "A row of numbers from 1 to 100 (or more) for each team. Each point scored crosses out the next number, so the last crossed-out number is always the current score. It is how official scorebooks work and it means you never add during the game."
      },
      {
        "q": "How many fouls before a player fouls out in youth basketball?",
        "a": "Five personal fouls in most youth and high-school leagues (six in the NBA). The sheet has five boxes per player; when the fifth is ticked the player is done, and the scorer should tell the referee."
      },
      {
        "q": "When is a team in the bonus?",
        "a": "It depends on the league. Under current high-school rules the fifth team foul in a quarter puts the opponent in the bonus with two free throws; older rules use the seventh foul in a half for one-and-one and the tenth for two shots. Check your league and use the team-foul boxes to count."
      },
      {
        "q": "Can a parent keep the score sheet?",
        "a": "Yes, and they usually do. The simple sheet on page 2 needs one instruction: tally the points in the quarter box when they happen. The full sheet on page 1 takes about a minute to explain and is the one to use at the scorer's table."
      }
    ]
  },
  {
    "slug": "basketball-stat-sheet-template",
    "title": "Basketball Stat Sheet Template (Free Printable PDF)",
    "description": "Free printable basketball stat sheet, 2 pages: a tally sheet for 14 players with 2PT, 3PT and FT made/attempted, rebounds, assists, steals, blocks, turnovers and fouls, plus a season totals page with FG% and PPG.",
    "excerpt": "A game stat sheet that two keepers can split, and a season totals page with the three numbers worth working out. Tally marks, no app, no spreadsheet.",
    "tag": "Basketball",
    "date": "2026-10-07",
    "readingTime": "6 min read",
    "keywords": [
      "basketball stat sheet template",
      "printable basketball stat sheet",
      "basketball stat sheet pdf",
      "basketball stats sheet",
      "youth basketball stat sheet",
      "basketball box score template",
      "basketball season stats sheet"
    ],
    "body": [
      {
        "p": "A stat sheet is only useful if it gets filled in every game, and most of them don't, because they ask one parent to track fifteen things at once. This one is built to be split. The shooting columns (2-point, 3-point and free throws, made and attempted) are one job; rebounds, assists, steals, blocks, turnovers and fouls are the other. Two keepers and you have a real box score. One keeper, and the sheet tells you which four columns to keep and which to let go. Page 2 is the season totals sheet with the three derived numbers that actually tell you something."
      },
      {
        "download": {
          "href": "/downloads/basketball-stat-sheet.pdf",
          "label": "Basketball Stat Sheet Template (printable PDF, 2 pages)",
          "note": "Page 1: game tally sheet, 14 players, 2PT/3PT/FT made-attempted, OREB, DREB, AST, STL, BLK, TO, PF, PTS, team totals. Page 2: season totals with GP, FG%, PPG. Free, no email required."
        }
      },
      {
        "h2": "What's on the game sheet"
      },
      {
        "table": {
          "headers": [
            "Column",
            "What to mark",
            "Who keeps it"
          ],
          "rows": [
            [
              "2PT m/a, 3PT m/a, FT m/a",
              "A tally on the left of the line for every make, on the right for every attempt (makes count as attempts too)",
              "Keeper 1: shooting only, eyes on the ball"
            ],
            [
              "OREB / DREB",
              "A tally when a player grabs a miss: offensive if it was our shot, defensive if theirs",
              "Keeper 2"
            ],
            [
              "AST, STL, BLK",
              "Tally. Assist = the pass before a made basket; steal = takes it from a dribbler or passing lane; block = deflects a shot",
              "Keeper 2"
            ],
            [
              "TO, PF",
              "Turnover = we lose it without a shot; PF from the referee's signal",
              "Keeper 2"
            ],
            [
              "PTS",
              "Add it at the break: 2 × 2PT made + 3 × 3PT made + FT made",
              "Either, at halftime and the end"
            ]
          ]
        }
      },
      {
        "h2": "One keeper? Track four things"
      },
      {
        "p": "If you only have one parent on the bench, do not try to fill every column. Keep the three shooting columns and turnovers, and leave the rest blank. Shooting tells you where your points come from and whether the problem is shot selection or finishing; turnovers tell you whether you got to shoot at all. Those four columns kept every game are worth more than twelve columns kept twice. The footer on the sheet says the same thing, because every coach needs reminding of it in week three."
      },
      {
        "h2": "The check that catches mistakes"
      },
      {
        "p": "Add the PTS column. It has to equal the scoreboard. If it doesn't, somebody's basket was marked in the wrong row, or a three was marked as a two, and you can usually find it in a minute at halftime while the players are getting water. Do this check every game and your season totals will be right; skip it and by January nobody trusts the sheet."
      },
      {
        "h2": "Season totals and the three numbers worth working out"
      },
      {
        "p": "Page 2 has a row per player and the columns to add each game sheet into: games played, field goals made and attempted, threes, free throws, rebounds, assists, steals, turnovers and points. The last two columns are the ones to actually talk about."
      },
      {
        "table": {
          "headers": [
            "Number",
            "How",
            "What it tells you"
          ],
          "rows": [
            [
              "FG%",
              "FGM ÷ FGA",
              "Youth teams live between 30% and 40%. Under 30% is usually shot selection, not shooting form — check the shot chart before you run a shooting drill"
            ],
            [
              "PPG",
              "PTS ÷ GP",
              "Compare it with minutes, not with the other players. A 4-point kid playing 8 minutes may be your most efficient scorer"
            ],
            [
              "AST ÷ TO (team)",
              "Team assists ÷ team turnovers",
              "Above 1.0 means the ball is moving. Below 0.7 means the offense is a dribble and a prayer. It moves faster than any other number once you work on it"
            ]
          ]
        }
      },
      {
        "p": "Resist the urge to add columns. A column with gaps is worse than no column, because it looks like data and isn't. If the sheet gets kept every game with four stats, add a fifth in December."
      },
      {
        "h2": "Or let the totals add themselves"
      },
      {
        "p": "The paper sheet is the bench copy. In My-Team Sports the Stats tab is a grid: enter points, rebounds, assists, steals and blocks per game, and the season totals, games played and per-game averages compute themselves and show on your team's site for parents. Score the game live from your phone and the points credited to each player land in the same place. Print the sheet, keep it in the gym, type the five numbers in on the drive home."
      }
    ],
    "related": [
      {
        "href": "/blog/basketball-score-sheet-template",
        "label": "Basketball Score Sheet",
        "note": "Running score, fouls and timeouts for the table"
      },
      {
        "href": "/blog/basketball-shot-chart-template",
        "label": "Basketball Shot Chart",
        "note": "Where the makes and misses happened"
      },
      {
        "href": "/blog/basketball-live-scoreboard-app",
        "label": "Basketball Live Scoreboard",
        "note": "Score the game from your phone"
      },
      {
        "href": "/blog/basketball-tryout-evaluation-form",
        "label": "Basketball Tryout Evaluation Form",
        "note": "Rate players before the season starts"
      }
    ],
    "faqs": [
      {
        "q": "What stats should you keep for youth basketball?",
        "a": "If you have one person: field goals made and attempted (2-point and 3-point), free throws made and attempted, and turnovers. Those tell you where points come from and whether you got to shoot. With two keepers add rebounds, assists, steals, blocks and fouls. Points are computed from the shooting columns."
      },
      {
        "q": "How do you keep basketball stats with tally marks?",
        "a": "Each shooting column is split by a line: a mark on the left for a make, a mark on the right for every attempt (a make is also an attempt). Other columns get one mark per event. Total between quarters, and check that the points column equals the scoreboard."
      },
      {
        "q": "How do you calculate field goal percentage?",
        "a": "Field goals made divided by field goals attempted, including both 2-point and 3-point shots. 12 makes on 30 attempts is 40%. Free throws are not field goals and are tracked separately."
      },
      {
        "q": "What is a good field goal percentage for a youth basketball team?",
        "a": "Most youth teams fall between 30% and 40% over a season. Below 30% usually means too many long two-point shots rather than bad shooters; pair the stat sheet with a shot chart to tell the difference."
      },
      {
        "q": "What is an assist-to-turnover ratio and what should it be?",
        "a": "Team assists divided by team turnovers. Above 1.0 is healthy for a youth team and means the ball is moving to open players; below 0.7 means possessions end in a dribble and a bad shot or a turnover. It is the quickest number to improve with passing drills and a simple offense."
      }
    ]
  },
  {
    "slug": "basketball-scouting-report-template",
    "title": "Basketball Scouting Report Template (Free Printable PDF)",
    "description": "Free printable basketball scouting report, 2 pages: key players with strengths, weaknesses and how to guard them, their offense and defense, a tendencies checklist, three keys to the game, and two half-court diagrams for their main set and out-of-bounds play.",
    "excerpt": "One opponent on one page, filled in from one game of watching: their best five, what they run, what they can't handle, and three keys for the bench. Page 2 is two courts to draw their sets.",
    "tag": "Basketball",
    "date": "2026-10-07",
    "readingTime": "6 min read",
    "keywords": [
      "basketball scouting report template",
      "printable basketball scouting report",
      "basketball scouting report pdf",
      "basketball scouting sheet",
      "how to scout a basketball team",
      "youth basketball scouting report",
      "basketball opponent scouting form"
    ],
    "body": [
      {
        "p": "You don't need film to scout a youth basketball team. You need one game of watching with a pen and a page that asks the right questions, and the discipline to only write down what you would tell your players. This printable is that page: their key players and how you guard each one, what they run on offense and how they defend, a checklist of tendencies, and three keys to the game in order. Page 2 is two half courts for the two things your players will see most, their main set and their go-to inbounds play."
      },
      {
        "download": {
          "href": "/downloads/basketball-scouting-report.pdf",
          "label": "Basketball Scouting Report Template (printable PDF, 2 pages)",
          "note": "Page 1: opponent details, key players table (6 rows), their offense, their defense, tendencies checklist, keys to the game. Page 2: two half-court diagrams with notes and a \"what we do about it\" box. High-school court lines. Free, no email required."
        }
      },
      {
        "h2": "How to scout a team in one game"
      },
      {
        "p": "Sit high, not on the baseline, and watch the team, not the ball. For the first quarter write nothing but names and numbers. By the second quarter you will know their best two players and what they want to do; write that down. In the second half, fill in the offense and defense lines and tick the tendencies. If you are scouting from a game your own team is playing, hand the page to an assistant or a parent with a basketball background; the coach never sees the game clearly enough to scout it."
      },
      {
        "h2": "The key players table"
      },
      {
        "table": {
          "headers": [
            "Column",
            "What to write",
            "Example"
          ],
          "rows": [
            [
              "Hand",
              "Which hand they drive with. Most youth players have one",
              "Right only"
            ],
            [
              "What they do well",
              "One thing. The thing they score with",
              "Drives right, pull-up from the elbow"
            ],
            [
              "Weakness",
              "One thing. The thing they avoid",
              "Won't go left; passes late off the drive"
            ],
            [
              "How we guard",
              "A sentence your defender can repeat",
              "Force left, hand up on the pull-up, no help needed"
            ]
          ]
        }
      },
      {
        "p": "Six rows is plenty. Youth teams run through two or three players; the rest of the report is about those two or three, and your best defender's assignment is the most important sentence on the page."
      },
      {
        "h2": "Their offense and their defense"
      },
      {
        "p": "The offense lines ask what they run against man, what they run against zone, whether they use ball screens, who takes the big shot, and what their baseline and sideline out-of-bounds plays look like. The defense lines ask their base (man, 2-3, 3-2, 1-3-1, or switching), whether and when they press, how they cover ball screens, how good the help side is, and which defender to attack and which to avoid. Circle the options that apply; most lines are a circle and a few words, which is the point. A scouting report your players can't absorb in five minutes before tipoff is a scouting report for you, not for them."
      },
      {
        "h2": "Tendencies: the checklist that wins youth games"
      },
      {
        "p": "The checklist at the bottom is the part most templates skip and the part that decides youth games. Slow starters, go on runs, fall apart under pressure, one ball-handler, short bench, bad free-throw team, crash the offensive glass, transition team. Each ticked box is a decision: one ball-handler means you press; short bench means you make them play fast and foul; bad free-throw team means you foul late instead of letting them run the clock. Tick what you saw, not what you assume, and turn each tick into a key."
      },
      {
        "h2": "Three keys, in order"
      },
      {
        "p": "The three lines at the bottom are the whole report as far as your players are concerned. Write them in order of importance and in words a ten-year-old can repeat back: \"Number 5 goes left. Nobody else shoots threes. Box out on every miss.\" Say them in the huddle before the game, again at halftime, and put the sheet on the bench where you can see it. If you can't get the report down to three keys, you don't have a report yet; you have notes."
      },
      {
        "h2": "Page 2: draw what they run"
      },
      {
        "p": "Two half courts, high-school lines, with note lines under each and a box for what you do about it. Draw their main half-court set on the left and their go-to out-of-bounds play on the right, with their players as O and yours as X. Draw it the way your players see it from the bench, not from the scouting seat. Two plays your team recognises are worth more than ten plays listed in a column, because recognition is what lets a kid be in the right spot before the ball gets there."
      },
      {
        "h2": "Keep the report where the roster lives"
      },
      {
        "p": "Scouting is half of a game plan, and the other half is your own: starters, matchups, rotation, your sets against what they run. The basketball game plan template pairs with this one. In My-Team Sports the Coach's Playbook draws and prints your own sets and inbounds plays for any sport, the roster and schedule live on your team's site, and the AI assistant coach turns a game's stats into a practice plan. Scout on paper, plan on paper, run the season in one place."
      }
    ],
    "related": [
      {
        "href": "/blog/basketball-game-plan-template",
        "label": "Basketball Game Plan",
        "note": "Starters, matchups, rotation and sets on one page"
      },
      {
        "href": "/blog/basketball-play-designer",
        "label": "Basketball Play Designer",
        "note": "Draw and print your own sets"
      },
      {
        "href": "/blog/basketball-depth-chart-template",
        "label": "Basketball Depth Chart",
        "note": "Three strings at five positions"
      },
      {
        "href": "/blog/basketball-shot-chart-template",
        "label": "Basketball Shot Chart",
        "note": "Chart their shots too"
      }
    ],
    "faqs": [
      {
        "q": "What should a basketball scouting report include?",
        "a": "Their best players with one strength, one weakness and how you guard each; what they run on offense against man and zone, plus their inbounds plays; their base defense, press and ball-screen coverage; a short list of tendencies; and three keys to the game your players can repeat. One page is the right length."
      },
      {
        "q": "How do you scout a youth basketball team without film?",
        "a": "Watch one of their games from high in the stands, not the baseline. Write only names and numbers in the first quarter, then their best two players and what they want to do, then the offense and defense lines in the second half. If the game is against your own team, give the sheet to an assistant; the head coach can't scout and coach at once."
      },
      {
        "q": "How many keys to the game should you give players?",
        "a": "Three, in order of importance, in plain words. More than three and nothing gets remembered. Repeat them before the game and at halftime."
      },
      {
        "q": "What tendencies matter most at the youth level?",
        "a": "One ball-handler (press them), a short bench (play fast, make them foul), a bad free-throw team (foul late rather than let them run clock), slow starters (press early), and teams that fall apart under pressure. The checklist on the sheet covers these and each tick becomes a decision."
      },
      {
        "q": "Should you scout at the youth level at all?",
        "a": "Yes, in proportion. One page from one game, three keys for the kids, two plays drawn. That is an hour of work and it changes how the first quarter goes. A ten-page report changes nothing because nobody reads it."
      }
    ]
  },
  {
    "slug": "basketball-game-plan-template",
    "title": "Basketball Game Plan Template (Free Printable PDF)",
    "description": "Free printable basketball game plan, 2 pages: starters and matchups, rotation by quarter, your sets against man and zone, defense, inbounds plays, press break, three keys to win, halftime box and timeout plan, plus two play-call cards to cut out.",
    "excerpt": "Everything you decided before tipoff on one page, so the timeout is for adjusting instead of remembering. Page 2 is two play-call cards: one for the bench, one for your pocket.",
    "tag": "Basketball",
    "date": "2026-10-07",
    "readingTime": "6 min read",
    "keywords": [
      "basketball game plan template",
      "printable basketball game plan",
      "basketball game plan pdf",
      "basketball play call sheet",
      "basketball play call card template",
      "youth basketball game plan",
      "basketball coaching game plan sheet"
    ],
    "body": [
      {
        "p": "A youth basketball timeout is thirty seconds long and the first fifteen go to getting the kids to look at you. If you are using the other fifteen to remember what you planned, you have no timeout. A game plan is the page where you decided everything before the gym got loud: who starts and who they guard, who comes in for whom and when, what you run against man and against zone, your inbounds plays, your press break, your defense, and the three things that win the game. This printable is that page, with a halftime box and a timeout plan, and a second page of play-call cards you cut in half: one for the bench, one for your pocket."
      },
      {
        "download": {
          "href": "/downloads/basketball-game-plan.pdf",
          "label": "Basketball Game Plan Template (printable PDF, 2 pages)",
          "note": "Page 1: starters and matchups, rotation by quarter, our offense (vs man, vs zone, first play, BLOB, SLOB, press break, last-shot), our defense, three keys, halftime adjustments, first two timeouts. Page 2: two play-call cards on dotted cut lines. Free, no email required."
        }
      },
      {
        "h2": "What goes on the page"
      },
      {
        "table": {
          "headers": [
            "Section",
            "What to decide",
            "Why before the game"
          ],
          "rows": [
            [
              "Starters and matchups",
              "Five starters by position and the opponent number each one guards",
              "The matchup is the first thing a kid forgets when the ball goes up"
            ],
            [
              "Rotation",
              "Who comes in for whom, at what minute, in each quarter",
              "Fair minutes get planned, not improvised; it also stops the parent conversation"
            ],
            [
              "Our offense",
              "First set against man, second set, what you run against zone, the first play of the game, BLOB, SLOB, press break, last-shot play",
              "Each is a call you make under pressure; write the name you will shout"
            ],
            [
              "Our defense",
              "Base defense, when you press, who guards their best player, how you handle ball screens, when you switch to zone, where you stop fouling",
              "The things that change mid-game are the things you decided a rule for"
            ],
            [
              "Keys to win",
              "Three, in order, in words your players can repeat",
              "Pregame huddle, halftime huddle, and the bench sheet"
            ],
            [
              "Halftime and timeouts",
              "A box for what changed at the half, and when you will call your first two timeouts",
              "The best time to plan a timeout is when nobody is yelling"
            ]
          ]
        }
      },
      {
        "h2": "The rotation table is the part parents care about"
      },
      {
        "p": "Five rows, one per quarter plus overtime, with who comes in, who comes out, and when. Fill it in before the game and you have done two things: you have guaranteed every kid the minutes you promised in August, and you have a piece of paper to point to when a parent asks. It also protects you from your own instincts. The urge in a close third quarter is to leave the starters in; the rotation table says the bench kid plays four minutes here, and the bench kid plays, and next week he is better for it."
      },
      {
        "h2": "Offense: name the calls, don't describe the plays"
      },
      {
        "p": "The offense lines are for the name you will shout, not a diagram. \"Vs man, first set: Horns.\" \"BLOB: Box.\" \"Press break: Line.\" If you don't have a name for it, you can't call it from the bench and your players can't recognise it. Youth teams need fewer plays with better names, and the page has room for exactly that: two sets against man, one against zone, one baseline and one sideline inbounds play, one press break, one last-shot play. That is a complete youth offense. Draw the plays on the play board; put the names here."
      },
      {
        "h2": "Defense: decide the rules you will need under pressure"
      },
      {
        "p": "Most mid-game defensive decisions are the same every game, so make them once: when you press (after made baskets? only when behind?), how you cover ball screens (go under against a non-shooter, over against a shooter), who guards their best player and whether he gets help, when you switch to zone (foul trouble? they can't shoot?), and the minute after which nobody fouls. The free-throw alignment line is the small one that wins games: decide who boxes out and who leaks out on a missed free throw, because it happens twenty times a game and nobody practises it."
      },
      {
        "h2": "Page 2: play-call cards"
      },
      {
        "p": "Two identical cards on dotted lines, each with slots for half-court sets, zone sets, BLOB, SLOB, press break and after-timeout plays, with a call and a one-line reminder for each. Cut them apart. One goes on the bench where the assistant can see it, one goes in your pocket for the timeout huddle. The reminder line is the coaching point you always forget to say: \"Horns: screener rolls, don't pop.\" Six plays a youth team actually knows beat twenty on a card, so fill the lines you will use and leave the rest blank."
      },
      {
        "h2": "Plan on paper, run the game live"
      },
      {
        "p": "The game plan is for the bench. My-Team Sports runs the rest. Draw and print the sets you named here in the Coach's Playbook, keep the rotation chart alongside the roster on your team's site, score the game live from your phone so the parents who aren't there see it, and let the AI assistant coach turn the stat sheet into Tuesday's practice plan. Print the plan Friday, fill it in Saturday morning, and spend the timeouts coaching."
      }
    ],
    "related": [
      {
        "href": "/blog/basketball-scouting-report-template",
        "label": "Basketball Scouting Report",
        "note": "The other half of the game plan"
      },
      {
        "href": "/blog/basketball-rotation-chart",
        "label": "Basketball Rotation Chart",
        "note": "Minutes planned by quarter"
      },
      {
        "href": "/blog/basketball-play-designer",
        "label": "Basketball Play Designer",
        "note": "Draw and print the sets you named"
      },
      {
        "href": "/blog/basketball-practice-plan-template",
        "label": "Basketball Practice Plan Template",
        "note": "Build the week from the game"
      }
    ],
    "faqs": [
      {
        "q": "What should a basketball game plan include?",
        "a": "Starters and who they guard, the substitution rotation by quarter, your offensive sets against man and zone with their call names, inbounds plays and a press break, your defensive rules (base defense, press, ball screens, when to switch to zone, when to stop fouling), three keys to win, and a plan for your first two timeouts. One page."
      },
      {
        "q": "How many plays should a youth basketball team have?",
        "a": "About six: two half-court sets against man, one against zone, a baseline and a sideline inbounds play, and a press break, plus one last-shot play if you want. Fewer plays with clear names and reminders are run better than a long list."
      },
      {
        "q": "What is a play-call card?",
        "a": "A pocket-sized list of your plays with the call you shout and a one-line coaching reminder for each. The PDF has two on a page with cut lines: one for the bench and one for the coach's pocket for timeouts."
      },
      {
        "q": "How do you plan substitutions in youth basketball?",
        "a": "Write a rotation table before the game: for each quarter, who comes in, who they replace, and at what minute. It guarantees the minutes you promised, keeps you from leaving starters in out of habit, and gives you something to show a parent who asks."
      },
      {
        "q": "When should you call a timeout in youth basketball?",
        "a": "Decide the triggers before the game and write them on the plan: a run of six or eight points against you, two turnovers in a row, or a dead ball before a last-shot situation. Pre-deciding means you call it on time instead of two baskets late."
      }
    ]
  },
  {
    "slug": "kick-return-depth-chart-template",
    "title": "Kick Return Depth Chart Template (Free Printable PDF)",
    "description": "Free printable kick return depth chart — all 11 spots (front line, wedge, up backs, returners) with starter and backup, plus the onside hands-team swap.",
    "excerpt": "The one unit where a missing kid costs you a touchdown the other way. All 11 kick return spots, a backup for each, and the onside swap already written down.",
    "tag": "Football",
    "date": "2026-09-22",
    "updated": "2026-09-22",
    "readingTime": "5 min read",
    "keywords": [
      "kick return depth chart",
      "kick return depth chart template",
      "kickoff return depth chart",
      "kick return positions",
      "football kick return team",
      "youth football kick return"
    ],
    "body": [
      {
        "p": "Most special teams sheets give kick return one row: two returners, nine blockers, done. Then a front-line kid misses a week, the wedge sets on the wrong hash, and the ball goes out at your own 12. Kick return is the unit where a missing player does the most damage, because every one of the 11 has a specific spot on the field and a specific man to find. This free template gives all 11 spots their own line, a backup for each, and a row for the swap you'll make when the other team shows onside."
      },
      {
        "download": {
          "href": "/downloads/kick-return-depth-chart.pdf",
          "label": "Kick Return Depth Chart Template (printable PDF)",
          "note": "Front line, wedge, up backs, and returners with starter + backup columns, plus a situational swap box for onside, squib, and deep kicks. Free, no email required."
        }
      },
      {
        "h2": "The 11 kick return spots"
      },
      {
        "table": {
          "headers": [
            "Group",
            "Count",
            "The job",
            "Who usually fits"
          ],
          "rows": [
            [
              "Front line",
              "5",
              "Retreat 10 yards, find your man, block him — not the ball",
              "Linemen who can run backwards without turning around"
            ],
            [
              "Wedge",
              "2",
              "Set the wedge at the 20, kick out the first man through",
              "Tight ends and fullbacks who like contact"
            ],
            [
              "Up backs",
              "2",
              "Field the short kick, block the second wave, make the call",
              "Sure-handed running backs and linebackers"
            ],
            [
              "Returners",
              "2",
              "Catch it clean, one call, get north — no dancing",
              "Your best athlete plus a second kid who never drops it"
            ]
          ]
        }
      },
      {
        "p": "The group that gets skipped is the up backs. Coaches pick returners and linemen and treat the middle as leftovers, but the up backs are the ones who handle a squib, call \"go\" or \"stay\" on a short kick, and pick up the gunner who beats the front line. Put your two most reliable non-returners there and name one of them the caller."
      },
      {
        "h2": "Backups: who moves when someone's out"
      },
      {
        "p": "The backup column isn't just a second name — it's a rule for how the unit shifts. A returner's backup is always an up back, never a front-line kid, because the up back has already been fielding kicks all week. An up back's backup comes from the wedge. A front-line backup can be almost anyone on the roster who can run backwards. Write the sheet that way and one absence moves one player, not four. Youth wrinkle: if your league has minimum-play rules, the front line is the easiest place in the whole game to get a kid his snaps — use the backup column as your playing-time ledger."
      },
      {
        "h2": "The swap column: onside, squib, deep"
      },
      {
        "p": "Kick return is the only unit where the other team picks your personnel. If the kicker lines up for an onside, your front line needs hands, not size — that's the hands team, and it should be written down before the game, not shouted from the sideline. A squib means the up backs are the returners now. A deep kick from a strong leg means your second returner drops back level with the primary. The sheet has one row for each so the swap is a read-off, not a debate during a TV timeout you don't have."
      },
      {
        "h2": "The Friday walk-through"
      },
      {
        "p": "Once a week, line the unit up on the sheet, read every spot out loud, and call one \"onside\" so the hands team runs on. Two minutes. The kids who've stood in the right spot on Friday don't stand in the wrong one on Saturday. Keep this page in the binder right behind the special teams depth chart — that one covers all five units at a glance, this one is the detail sheet for the unit that needs it most."
      },
      {
        "h2": "Keep it with the roster"
      },
      {
        "p": "A kick return chart drifts the moment a kid misses practice. If your roster and attendance live on My-Team Sports, you already know who's available before you fill in the backup column — update the sheet from real attendance instead of memory, and post the week's units on the team site so parents see where their kid lines up."
      }
    ],
    "related": [
      {
        "href": "/blog/special-teams-depth-chart-template",
        "label": "Special Teams Depth Chart Template",
        "note": "All five units on one sheet"
      },
      {
        "href": "/blog/football-depth-chart-template",
        "label": "Football Depth Chart Template",
        "note": "Offense and defense, printable"
      },
      {
        "href": "/blog/4-4-defense-depth-chart-template",
        "label": "4-4 Defense Depth Chart Template",
        "note": "Every spot three deep"
      }
    ],
    "faqs": [
      {
        "q": "How many players are on a kick return team?",
        "a": "Eleven, like every other unit: a five-man front line, two wedge blockers, two up backs, and two returners. The exact shape varies by scheme, but almost every youth and high school return uses some version of 5-2-2-2."
      },
      {
        "q": "What is the hardest position on kick return?",
        "a": "The up backs. They have to field short and squib kicks, make the go-or-stay call for the returners, and block the first man who beats the front line — all in about four seconds. Put sure-handed, calm kids there, not leftovers."
      },
      {
        "q": "Should my best athlete be the kick returner?",
        "a": "Usually, but only if he catches it clean every time. A dropped kick costs more than a slow return gains. If your fastest kid is shaky under the ball, make him the second returner and give the primary spot to the kid who never drops it."
      }
    ]
  },
  {
    "slug": "4-4-defense-depth-chart-template",
    "title": "4-4 Defense Depth Chart Template (Free Printable PDF)",
    "description": "Free printable 4-4 defense depth chart — all 11 spots three deep (DE, DT, OLB, ILB, CB, S), a cross-training column, and nickel and goal-line swaps.",
    "excerpt": "Every 4-4 spot three deep, the two positions you must cross-train, and the Friday check that keeps a Saturday injury from moving four players at once.",
    "tag": "Football",
    "date": "2026-09-12",
    "updated": "2026-09-12",
    "readingTime": "5 min read",
    "keywords": [
      "4-4 defense depth chart template",
      "4 4 defense depth chart",
      "4-4 defense depth chart pdf",
      "4-4 defense positions",
      "youth football 4-4 defense",
      "football defensive depth chart template"
    ],
    "body": [
      {
        "p": "The 4-4 is the youth football default for a reason: eight players in the box, simple run fits, and every linebacker reads the same key. Its weakness is depth. With four linebackers on the field, one injury can shift two other players and change everyone's reads. A depth chart built for the 4-4 — not a generic offense-defense-special-teams sheet — is what keeps that from turning into a mid-game scramble."
      },
      {
        "download": {
          "href": "/downloads/4-4-defense-depth-chart.pdf",
          "label": "4-4 Defense Depth Chart (printable PDF)",
          "note": "All 11 positions with first, second, and third string, a cross-training column, and a box for the nickel and goal-line swaps. Free, no email required."
        }
      },
      {
        "h2": "The 11 spots in a 4-4"
      },
      {
        "table": {
          "headers": [
            "Position",
            "Count",
            "The job",
            "Who usually fits"
          ],
          "rows": [
            [
              "Defensive end",
              "2",
              "Set the edge, turn everything inside, contain on bootlegs",
              "Long, disciplined players who won't chase the fake"
            ],
            [
              "Defensive tackle",
              "2",
              "Two-gap the guards, eat double teams, stop the dive",
              "Your two biggest linemen who play low"
            ],
            [
              "Outside linebacker",
              "2",
              "Force player against the run, flat coverage against the pass",
              "Athletic kids who tackle in space"
            ],
            [
              "Inside linebacker",
              "2",
              "Read the near back, fill the A and B gaps, call the front",
              "Your smartest players — they run the defense"
            ],
            [
              "Cornerback",
              "2",
              "Deep third or man on the widest receiver, secondary contain",
              "Fast, willing to tackle in the open field"
            ],
            [
              "Free safety",
              "1",
              "Last line of defense, alley player on the run, deep middle",
              "The best tackler you have who can also cover"
            ]
          ]
        }
      },
      {
        "h2": "How to fill the three strings"
      },
      {
        "p": "First string is the 11 who start. Second string is the first name you would call for each spot — and here is the rule that makes the chart useful: one player can back up two positions, but never two positions that go down together. Your left and right tackle do not share a backup, because a chop block takes both out on the same play. Your two corners do not share a backup for the same reason on a crackback."
      },
      {
        "p": "Third string is the emergency plan, and at the youth level it is usually a two-way starter coming over from offense. Write that name down anyway. The point of the third column is that you decided before the game, not in the 30 seconds after the trainer waves you over."
      },
      {
        "h2": "The two positions you must cross-train"
      },
      {
        "p": "Inside linebacker and free safety. The inside linebackers make the front call and read the back; the safety is the only player between a missed tackle and the end zone. If your second-string players at either spot have never taken a full practice rep there, the depth chart is a list of names, not a plan. Give both backups a full team period every week — the cross-training column on the PDF is there so you remember who has actually done it."
      },
      {
        "h2": "Nickel and goal-line swaps"
      },
      {
        "p": "You will not stay in a base 4-4 all game. On third and long you probably pull an inside linebacker for a fifth defensive back; inside the five you probably go to a 6-2 with two ends crashing. Write both swaps in the box at the bottom of the chart: which player leaves, which player enters, and who moves. When the down-and-distance comes up, you read it out loud instead of solving it."
      },
      {
        "h2": "The Friday five-minute check"
      },
      {
        "ul": [
          "Cross out anyone who missed a practice this week and confirm the backup below them knows they are one play away.",
          "Read the two swaps out loud to the players involved so nobody is surprised on Saturday.",
          "Make sure no two positions that get hurt together share a backup.",
          "Give a copy to your assistant. The chart on your clipboard does not help if you are down the sideline arguing a spot."
        ]
      }
    ],
    "related": [
      {
        "href": "/blog/football-depth-chart-template",
        "label": "Football Depth Chart Template",
        "note": "Offense, defense, and special teams on one sheet"
      },
      {
        "href": "/blog/special-teams-depth-chart-template",
        "label": "Special Teams Depth Chart Template",
        "note": "All five kicking units with a backup for every spot"
      },
      {
        "href": "/blog/football-practice-plan-template",
        "label": "Football Practice Plan Template",
        "note": "Build the team period where backups get real reps"
      }
    ],
    "faqs": [
      {
        "q": "What is a 4-4 defense in youth football?",
        "a": "A base front with four down linemen (two ends, two tackles) and four linebackers (two inside, two outside), backed by two cornerbacks and one free safety. It puts eight players near the line of scrimmage, which is why it is so common against run-heavy youth offenses."
      },
      {
        "q": "How many players are on a 4-4 depth chart?",
        "a": "Eleven starting spots. A complete chart lists a first, second, and third option at every one — 33 names on paper, though at the youth level many of those names repeat because players go both ways."
      },
      {
        "q": "Can I use this chart for a 4-3 or 6-2?",
        "a": "Yes. Use the swap box at the bottom to note which linebacker becomes a fifth defensive back for the 4-3 nickel look and which ends crash down for the 6-2 goal-line front. Most youth teams run all three out of the same personnel."
      }
    ]
  },
  {
    "slug": "basketball-tryout-plan-template",
    "title": "Basketball Tryout Plan Template (Free Printable PDF)",
    "description": "Free printable 90-minute basketball tryout plan — timed skill stations, evaluator assignments, and a scrimmage block so every player is seen the same way.",
    "excerpt": "A 90-minute tryout that runs itself: six timed blocks, evaluators who know exactly what to watch, and a scrimmage that answers the questions the drills cannot.",
    "tag": "Basketball",
    "date": "2026-09-12",
    "updated": "2026-09-12",
    "readingTime": "5 min read",
    "keywords": [
      "basketball tryout plan",
      "basketball tryout plan pdf",
      "basketball tryout schedule",
      "youth basketball tryout plan",
      "how to run a basketball tryout",
      "basketball tryout drills"
    ],
    "body": [
      {
        "p": "A tryout is the one practice all season where the outcome has to be defensible. The way you make it defensible is not a better eye — it is a plan that shows every player the same drills, for the same amount of time, in front of the same evaluators. This 90-minute plan does that with six timed blocks. Run it on day one, use the blank second page to adjust for day two, and the roster decisions will explain themselves."
      },
      {
        "download": {
          "href": "/downloads/basketball-tryout-plan.pdf",
          "label": "Basketball Tryout Plan (printable PDF)",
          "note": "90-minute station plan with timing, evaluator rotation, and a scrimmage block, plus a blank second page to plan day two. Free, no email required."
        }
      },
      {
        "h2": "The 90-minute plan"
      },
      {
        "table": {
          "headers": [
            "Time",
            "Block",
            "What evaluators watch"
          ],
          "rows": [
            [
              "0–10",
              "Check-in, numbers on, dynamic warm-up",
              "Nothing yet — get names matched to numbers"
            ],
            [
              "10–25",
              "Station 1: ball handling (two-ball, cone weave, pressure dribble)",
              "Eyes up, weak hand, composure when a defender closes"
            ],
            [
              "25–40",
              "Station 2: shooting (form shots, catch-and-shoot, off the dribble)",
              "Footwork and balance before makes and misses"
            ],
            [
              "40–55",
              "Station 3: defense and footwork (closeouts, slides, shell drill)",
              "Stance, effort, communication — the things that cannot be taught by December"
            ],
            [
              "55–70",
              "3-on-3 half court, rotating winners",
              "Decision making with space, willingness to pass"
            ],
            [
              "70–85",
              "5-on-5 full court, balanced teams",
              "Transition effort, role acceptance, how they treat a teammate's mistake"
            ],
            [
              "85–90",
              "Free throws under fatigue, wrap-up, what to expect next",
              "Who wants the ball when they are tired"
            ]
          ]
        }
      },
      {
        "h2": "Stations, not lines"
      },
      {
        "p": "Split the gym into three stations and rotate groups of eight to ten every 15 minutes. Two things happen: every player gets three times the reps they would get in a single line, and each evaluator sees every player doing the same drill in the same window. If you have one coach, run the stations in sequence for the whole group instead and keep the timing — consistency matters more than parallelism."
      },
      {
        "h2": "Assigning evaluators"
      },
      {
        "p": "Give each evaluator one station and one skill set for the drill blocks, then have everyone score the scrimmage. A coach who only watches ball handling for 15 minutes rates it far more consistently than one trying to score eight skills at once. Use the same rating sheet for every player — the tryout evaluation form linked below is built to sit next to this plan — and collect the sheets before anyone talks about players."
      },
      {
        "h2": "The scrimmage answers the questions drills cannot"
      },
      {
        "p": "Drills tell you who can shoot. Scrimmages tell you who will pass to the open player, who sprints back on defense, and who says something to a teammate after a turnover. Balance the teams on purpose so a good player is not hidden on a bad team, and rotate every three minutes so no one sits. This is where the middle of your roster gets decided."
      },
      {
        "h2": "Day two"
      },
      {
        "ul": [
          "Shorten stations to ten minutes and lengthen the scrimmage — you have seen the skills, now watch the decisions.",
          "Move the players you are unsure about onto the same team so they are compared directly.",
          "Run one new drill nobody has seen. Coachability shows up in the first three reps of something unfamiliar.",
          "Post cut decisions the same way for everyone, with the rating sheet available to any parent who asks."
        ]
      }
    ],
    "related": [
      {
        "href": "/blog/basketball-tryout-evaluation-form",
        "label": "Basketball Tryout Evaluation Form",
        "note": "The rating sheet built to sit next to this plan"
      },
      {
        "href": "/blog/basketball-drills-for-beginners",
        "label": "Basketball Drills for Beginners",
        "note": "Station-ready drills for the skill blocks"
      },
      {
        "href": "/blog/basketball-depth-chart-template",
        "label": "Basketball Depth Chart",
        "note": "Turn tryout scores into a rotation"
      }
    ],
    "faqs": [
      {
        "q": "How long should a basketball tryout be?",
        "a": "Ninety minutes is enough to see three skill stations and a full scrimmage without fatigue distorting the results. Run two sessions on separate days if you have more than about 30 players or a hard roster limit."
      },
      {
        "q": "What drills should a basketball tryout include?",
        "a": "One ball-handling block, one shooting block, one defense and footwork block, then 3-on-3 and 5-on-5 play. Keep the drills simple — you are evaluating the player, not their ability to learn a complicated drill in two minutes."
      },
      {
        "q": "How do you evaluate players fairly at a tryout?",
        "a": "Same drills, same time, same evaluators, same rating sheet, and the sheet gets filled out before anyone discusses names. The plan handles the first four; the evaluation form handles the fifth."
      }
    ]
  },
  {
    "slug": "baseball-depth-chart-template",
    "title": "Baseball Depth Chart Template (Free Printable PDF)",
    "description": "Free printable baseball depth chart — nine positions plus DH three deep, a pitching staff and pitch-count box, and a layout that works for softball too.",
    "excerpt": "Nine positions three deep, a pitching staff box that respects pitch counts, and the two spots that need a real backup before the first pitch.",
    "tag": "Baseball",
    "date": "2026-09-12",
    "updated": "2026-09-12",
    "readingTime": "5 min read",
    "keywords": [
      "baseball depth chart template",
      "baseball depth chart pdf",
      "softball depth chart template",
      "baseball position chart fillable",
      "baseball position template",
      "youth baseball depth chart"
    ],
    "body": [
      {
        "p": "A lineup card tells you who is playing today. A depth chart tells you who plays when today goes sideways — the catcher takes a foul tip off the hand, your starter hits the pitch count in the fourth, the shortstop has a tournament with his travel team. Most youth coaches carry that plan in their head. This sheet puts it on paper so an assistant can run the dugout while you argue a call."
      },
      {
        "download": {
          "href": "/downloads/baseball-depth-chart.pdf",
          "label": "Baseball & Softball Depth Chart (printable PDF)",
          "note": "Nine positions plus DH/EH with three options each, a pitching staff and pitch-count box, and a catcher backup line. Works for softball as-is. Free, no email required."
        }
      },
      {
        "h2": "Positions, three deep"
      },
      {
        "table": {
          "headers": [
            "Position",
            "Fill it in this order",
            "Backup rule"
          ],
          "rows": [
            [
              "Catcher",
              "1st",
              "Backup must have caught a full game this season — not a practice"
            ],
            [
              "Pitcher",
              "2nd",
              "See the staff box — depth here is a rotation, not a name"
            ],
            [
              "Shortstop",
              "3rd",
              "Your best infield arm; backup is usually the second baseman"
            ],
            [
              "Center field",
              "4th",
              "Your best outfield range; backup comes from a corner"
            ],
            [
              "First and third base",
              "5th",
              "Corners can back each other up — same throws, mirrored"
            ],
            [
              "Second base",
              "6th",
              "The easiest infield spot to fill from the bench"
            ],
            [
              "Left and right field",
              "7th",
              "Where your developing players get innings without hiding them"
            ],
            [
              "DH / EH",
              "8th",
              "The best bat not in the field; write the extra hitter here in leagues that allow it"
            ]
          ]
        }
      },
      {
        "h2": "The two positions you must have a real backup for"
      },
      {
        "p": "Catcher and pitcher. Everyone else can be covered by moving a competent athlete over for an inning. A backup catcher who has never blocked a ball in the dirt with runners on will cost you a game in one inning, and a pitcher you did not plan for will either throw past his count or be a position player walking the bases loaded. Write both backups down before the season and give them real reps. Everything else on the sheet is a preference; those two are a plan."
      },
      {
        "h2": "Pitch counts change the chart"
      },
      {
        "p": "The pitching staff box has room for each pitcher's pitch count from the last outing and the rest days required. That is not bookkeeping — it is the depth chart for the one position where the rules decide availability. Fill it in after every game and the question of who can pitch Saturday answers itself on Friday."
      },
      {
        "h2": "Using it with your lineup card"
      },
      {
        "ul": [
          "Build the lineup card from the first column, then keep the depth chart on the dugout wall for the game.",
          "When you substitute, cross out on the depth chart, not the lineup card — the card is the official record and the umpire has a copy.",
          "Refresh the sheet after every game: who caught, who pitched and for how many pitches, who is unavailable next week.",
          "For softball, the layout is identical — the pitch-count box works for innings-pitched limits instead."
        ]
      }
    ],
    "related": [
      {
        "href": "/blog/baseball-scouting-report-template",
        "label": "Baseball Scouting Report",
        "note": "Hitters, pitchers and a spray chart"
      },
      {
        "href": "/blog/baseball-lineup-card-template",
        "label": "Baseball Lineup Card Template",
        "note": "Today's nine, batting order and positions"
      },
      {
        "href": "/blog/softball-lineup-card-template",
        "label": "Softball Lineup Card Template",
        "note": "The softball version of the lineup card"
      },
      {
        "href": "/blog/youth-baseball-practice-plan",
        "label": "Youth Baseball Practice Plan",
        "note": "Where your backup catcher gets real reps"
      }
    ],
    "faqs": [
      {
        "q": "What is a baseball depth chart?",
        "a": "A list of the first, second, and third choice at every defensive position plus a pitching staff plan. Unlike a lineup card, it covers what happens when the starter is unavailable — injury, pitch count, absence — before it happens."
      },
      {
        "q": "Does this work for softball?",
        "a": "Yes. The nine positions and DH/EH are the same. Use the pitching box to track innings pitched instead of pitch counts if that is what your league limits."
      },
      {
        "q": "How is a depth chart different from a lineup card?",
        "a": "The lineup card is the official document for one game: batting order and starting positions. The depth chart is the plan behind it — who backs up each spot and who can pitch — and it stays on the dugout wall all season."
      }
    ]
  },
  {
    "slug": "flag-football-depth-chart-template",
    "title": "Flag Football Depth Chart Template (Free Printable PDF)",
    "description": "Free printable flag football depth chart for 5v5 and 7v7 — offense and defense two deep, a snapper line, and a playing-time tally for fair rotations.",
    "excerpt": "5v5 and 7v7 on one sheet, two strings that are actually enough, and the playing-time column that ends the 'my kid sat all game' conversation.",
    "tag": "Flag Football",
    "date": "2026-09-12",
    "updated": "2026-09-12",
    "readingTime": "4 min read",
    "keywords": [
      "flag football depth chart template",
      "flag football depth chart",
      "5v5 flag football depth chart",
      "7v7 flag football positions chart",
      "flag football rotation chart",
      "youth flag football lineup"
    ],
    "body": [
      {
        "p": "Flag football rosters are small, games are short, and most leagues require equal playing time. That combination makes a tackle-football depth chart the wrong tool — you do not need three strings at 11 positions, you need two strings at five or seven and a way to prove everyone played. This sheet is built for exactly that."
      },
      {
        "download": {
          "href": "/downloads/flag-football-depth-chart.pdf",
          "label": "Flag Football Depth Chart (printable PDF)",
          "note": "5v5 and 7v7 layouts — offense and defense with two strings, a snapper line, and a playing-time tally column. Free, no email required."
        }
      },
      {
        "h2": "5v5 and 7v7 spots"
      },
      {
        "table": {
          "headers": [
            "Format",
            "Offense",
            "Defense"
          ],
          "rows": [
            [
              "5v5",
              "Quarterback, center, three receivers (one often lines up as a running back)",
              "One rusher, two flat/short defenders, two deep safeties — or a 2-3 with no rusher"
            ],
            [
              "7v7",
              "Quarterback, center, running back, four receivers",
              "Two rushers or a rusher plus a spy, two short defenders, three deep"
            ]
          ]
        }
      },
      {
        "h2": "Two strings is enough"
      },
      {
        "p": "With a roster of ten to twelve, a second string is your whole bench. List the starter and the first substitute at every spot and stop there. What matters more than a third name is that the second-string quarterback has taken snaps in practice this week and the second-string center can snap under a rush — write a check mark next to their names when they have."
      },
      {
        "h2": "Equal playing time without losing the game"
      },
      {
        "p": "The playing-time column is a tally: a mark for every series a player is on the field. Rotate by series, not by quarter, and rotate the receivers and short defenders freely — those are the spots where a substitution changes the least. Keep your quarterback and center steady through a drive and swap them between drives. By halftime, the tally tells you who needs the second half before a parent tells you."
      },
      {
        "ul": [
          "Rotate by series so every player gets full possessions, not scattered plays.",
          "Swap receivers and short defenders first; they are the lowest-risk substitutions.",
          "Change quarterback and center between drives, not in the middle of one.",
          "Show the tally to any parent who asks. It ends the conversation."
        ]
      },
      {
        "h2": "The snapper problem"
      },
      {
        "p": "Every flag football team has one player who can snap cleanly and one who cannot. If the good one is out, your offense is done. The sheet has a dedicated snapper line separate from the center position so you list two players who have actually snapped in practice — not two players who happen to be standing at center."
      }
    ],
    "related": [
      {
        "href": "/blog/flag-football-play-sheet-template",
        "label": "Flag Football Play Sheet Template",
        "note": "The plays your depth chart is running"
      },
      {
        "href": "/blog/flag-football-practice-plan-template",
        "label": "Flag Football Practice Plan Template",
        "note": "Where second-string snappers get their reps"
      },
      {
        "href": "/blog/flag-football-positions-5v5",
        "label": "5v5 Flag Football Positions",
        "note": "What each spot on the chart does"
      }
    ],
    "faqs": [
      {
        "q": "How many positions are on a flag football depth chart?",
        "a": "Five on offense and five on defense for 5v5; seven and seven for 7v7. The printable lists both formats with two strings each, plus a separate snapper line."
      },
      {
        "q": "How do you rotate players in flag football fairly?",
        "a": "Rotate by series rather than by quarter, substitute receivers and short defenders first, keep the quarterback and center together through a drive, and keep a tally of series played per player. The chart has a column for the tally."
      },
      {
        "q": "Do I need a third string in flag football?",
        "a": "Almost never. With a ten to twelve player roster, the second string is the entire bench. Spend the effort on making sure the backups at quarterback and center have practiced the job instead."
      }
    ]
  },
  {
    "slug": "volleyball-lineup-sheet-template",
    "title": "Volleyball Lineup Sheet Template (Free Printable PDF)",
    "description": "A free printable volleyball lineup sheet with serve order, starting zones, and libero rows — one card per set, ready for club and school volleyball.",
    "excerpt": "Serve order, starting zones, and libero rows on one printable card per set — filled out before warmups, not argued at the score table.",
    "tag": "Volleyball",
    "date": "2026-08-24",
    "updated": "2026-08-24",
    "readingTime": "4 min read",
    "keywords": [
      "volleyball lineup sheet",
      "printable volleyball lineup sheet",
      "volleyball lineup template",
      "volleyball rotation lineup sheet",
      "volleyball lineup card",
      "volleyball serving order sheet"
    ],
    "body": [
      {
        "p": "Every volleyball lineup is really one decision: the serve order. Get those six numbers right and the rotation, the front row, and the matchups all follow from it. This free printable gives you one clean card per set — serve order 1 through 6, each player's starting zone, and a dedicated libero row — so the lineup you hand the scorekeeper is the one you actually planned."
      },
      {
        "download": {
          "href": "/downloads/volleyball-lineup-sheet.pdf",
          "label": "Volleyball Lineup Sheet Template (printable PDF)",
          "note": "Cards for five sets, serve order 1–6, starting zones, libero and subs rows, plus a rotation cheat box. Free, no email required."
        }
      },
      {
        "h2": "What is on the sheet"
      },
      {
        "p": "Five set cards (three on page one, two on page two — enough for a full five-set match), each with serve order slots 1–6, jersey number and name columns, a starting-zone column, a libero row, and a substitutes line. Page two adds a rotation reminder box with the overlap basics, because the fastest way to lose a point in youth volleyball is a rotation fault nobody caught until the whistle."
      },
      {
        "h2": "Setting the serve order"
      },
      {
        "p": "Three rules cover most teams. Put your best server in slot one — she may serve five or six in a row while everyone else is still nervous. Split your two strongest hitters so one is always front row. And put your setter where your system expects her: in a 5-1 the setter's slot decides every rotation that follows, so pick it first and build around it. Write the zones in before you arrive; the card is the plan, warmups are for volleyball."
      },
      {
        "h2": "Do not forget the libero rules"
      },
      {
        "p": "The libero doesn't appear in the serve order — she replaces back-row players (usually the middles) without a formal substitution. That trips up new scorekeepers constantly, which is why the card gives her a separate labeled row instead of a slot in the six. Write who she replaces, hand the card over, and the score table has no questions to ask."
      },
      {
        "h2": "From paper card to live lineup"
      },
      {
        "p": "The paper card runs the bench; the season runs better online. With My-Team Sports your roster, schedule, and lineups live on one team site parents open like an app — and the live scorekeeper tracks sets point by point from your phone while the AI assistant coach plans your next practice. Print the card, clip it to the bench, and let the site handle everything else."
      }
    ],
    "related": [
      {
        "href": "/blog/volleyball-game-plan-template",
        "label": "Volleyball Game Plan",
        "note": "Rotation, subs and serving plan"
      },
      {
        "href": "/blog/volleyball-rotation-explained",
        "label": "Volleyball Rotation Explained",
        "note": "The overlap rules, minus the headache"
      },
      {
        "href": "/blog/volleyball-practice-plan-template",
        "label": "Volleyball Practice Plan Template",
        "note": "A full practice, ready to print"
      },
      {
        "href": "/blog/live-scorekeeping-every-sport",
        "label": "Live Scorekeeping",
        "note": "Every sport, one scoreboard"
      }
    ],
    "faqs": [
      {
        "q": "How do you fill out a volleyball lineup sheet?",
        "a": "List your six starters in serve order — slot one serves first — with each player's jersey number and starting zone. Note your libero separately (she is not part of the serve order) along with who she replaces, and list eligible substitutes at the bottom. Hand a copy to the scorekeeper before each set."
      },
      {
        "q": "Does the libero go on the volleyball lineup?",
        "a": "The libero is listed on the lineup sheet but not in the serve order. She replaces back-row players — most often the middle blockers — without a formal substitution, so she gets her own row on the card rather than one of the six slots."
      },
      {
        "q": "What order should volleyball players serve in?",
        "a": "A common shape: best server first, setter placed to fit your system (a 5-1 builds around the setter's slot), and your two strongest hitters split three slots apart so one is always in the front row. Adjust for matchups set by set — that's why the sheet gives you one card per set."
      }
    ]
  },
  {
    "slug": "volleyball-stat-sheet-template",
    "title": "Volleyball Stat Sheet Template (Free Printable PDF)",
    "description": "A free printable volleyball stat sheet — aces, kills, digs, assists, blocks, and errors in a simple tally grid a parent volunteer can keep from the bench.",
    "excerpt": "Eight stats that actually change coaching decisions, in a tally grid simple enough to keep during a rally.",
    "tag": "Volleyball",
    "date": "2026-08-24",
    "updated": "2026-08-24",
    "readingTime": "4 min read",
    "keywords": [
      "volleyball stat sheet",
      "printable volleyball stat sheets",
      "volleyball stats template",
      "volleyball stat tracking sheet",
      "high school volleyball stat sheet",
      "volleyball hitting percentage"
    ],
    "body": [
      {
        "p": "Most volleyball stat sheets fail the same way: they track twenty numbers and get abandoned by the second set. This free printable tracks eight — the ones that actually change what you coach on Tuesday — in a tally grid simple enough for a parent volunteer to keep during a rally."
      },
      {
        "download": {
          "href": "/downloads/volleyball-stat-sheet.pdf",
          "label": "Volleyball Stat Sheet Template (printable PDF)",
          "note": "Per-set tally grid for 12 players across 8 stats, plus a match summary page with totals and hitting percentage. Free, no email required."
        }
      },
      {
        "h2": "The eight stats worth keeping"
      },
      {
        "table": {
          "headers": [
            "Stat",
            "What it tells you"
          ],
          "rows": [
            [
              "Aces / Serve errors",
              "Whether aggressive serving is paying for its misses — the first ratio to fix at youth level"
            ],
            [
              "Kills / Attack errors",
              "Who should get more swings, and whether they're earning points or donating them"
            ],
            [
              "Assists",
              "Whether the offense runs through your setter or around her"
            ],
            [
              "Digs",
              "Your real back-row anchor — often not who you'd guess"
            ],
            [
              "Blocks",
              "Whether your middles are closing, or reaching"
            ],
            [
              "Reception errors",
              "Who the other team will serve at all night — because they're tallying this too"
            ]
          ]
        }
      },
      {
        "h2": "How to keep it without losing the match"
      },
      {
        "p": "Tally marks, not numbers. One sheet per set, one volunteer, one pen — the sheet is laid out so every player is a row and every stat is a column wide enough for hash marks. If you only have one stat-keeper, have them track serving and attacking and let the rest go; a complete record of two stats beats a guess at eight. Total the columns between sets, and the halftime talk writes itself."
      },
      {
        "h2": "The one derived number: hitting percentage"
      },
      {
        "p": "Kills minus attack errors, divided by total attempts. It's the single most honest hitting stat because it punishes donated points: a hitter with 10 kills and 8 errors is hurting you more than one with 6 and 1. The summary page has the formula printed on it with space to work it per player — above .200 is solid at the high school level, and at youth level the trend matters more than the number."
      },
      {
        "h2": "From tally marks to live stats"
      },
      {
        "p": "Paper stats are great until someone asks what happened two weeks ago. With My-Team Sports, the live scorekeeper tracks every set from your phone and the team site keeps the season's results where parents can see them — no app install, one link, and your stat history stops living in a binder in the trunk of your car."
      }
    ],
    "related": [
      {
        "href": "/blog/volleyball-scouting-report-template",
        "label": "Volleyball Scouting Report",
        "note": "Chart the other team"
      },
      {
        "href": "/blog/volleyball-lineup-sheet-template",
        "label": "Volleyball Lineup Sheet",
        "note": "Serve order and zones, one card per set"
      },
      {
        "href": "/blog/volleyball-rotation-explained",
        "label": "Volleyball Rotation Explained",
        "note": "The overlap rules, minus the headache"
      },
      {
        "href": "/blog/live-scorekeeping-every-sport",
        "label": "Live Scorekeeping",
        "note": "Every sport, one scoreboard"
      }
    ],
    "faqs": [
      {
        "q": "What stats should you track in volleyball?",
        "a": "For most teams: aces, serve errors, kills, attack errors, assists, digs, blocks, and reception errors. Those eight cover serving, attacking, running the offense, and defense — enough to make lineup and practice decisions without needing a trained statistician on the bench."
      },
      {
        "q": "What is a good hitting percentage in volleyball?",
        "a": "Hitting percentage is kills minus attack errors, divided by total attack attempts. Above .200 is solid at the high school level and .300+ is excellent. At the youth level the trend week to week matters more than the absolute number."
      },
      {
        "q": "Who should keep stats for a youth volleyball team?",
        "a": "A parent volunteer is the standard answer — the sheet just has to be simple enough, which is why a tally grid beats an app with forty buttons. If you only have one volunteer, track serving and attacking accurately and skip the rest."
      }
    ]
  },
  {
    "slug": "basketball-shot-chart-template",
    "title": "Basketball Shot Chart Template (Free Printable PDF)",
    "description": "Free printable basketball shot chart, 4 pages: 12-zone chart with tally table, full-page game chart, four quarter charts, and a 5-spot practice shooting chart.",
    "excerpt": "Four shot charts in one printable — zone, game, quarter, and practice shooting — so by halftime you know which shots to stop taking and by next week which ones to fix.",
    "tag": "Basketball",
    "date": "2026-08-24",
    "updated": "2026-12-31",
    "readingTime": "6 min read",
    "keywords": [
      "basketball shot chart template",
      "printable basketball shot chart",
      "basketball shot chart pdf",
      "basketball zone shot chart",
      "shot chart basketball",
      "basketball shooting chart printable",
      "youth basketball shot tracking"
    ],
    "body": [
      {
        "p": "A shot chart is the cheapest scouting tool in basketball: one page, one pen, and by halftime you know exactly where your points come from and which shots you should stop taking. The problem with most free templates is that they're one blank half court — fine for marking makes and misses, useless for adding anything up. This printable is four charts in one PDF: a 12-zone chart with a tally table, a full-page game chart, four quarter charts, and a five-spot shooting chart for practice. Pick the page that matches the job."
      },
      {
        "download": {
          "href": "/downloads/basketball-shot-chart.pdf",
          "label": "Basketball Shot Chart Template (printable PDF, 4 pages)",
          "note": "Page 1: 12-zone chart + tally table. Page 2: full-page game chart. Page 3: four quarter charts. Page 4: 5-spot shooting chart for practice. High-school court lines. Free, no email required."
        }
      },
      {
        "h2": "Which shot chart do you need?"
      },
      {
        "table": {
          "headers": [
            "Chart",
            "Best for",
            "Who keeps it"
          ],
          "rows": [
            [
              "Zone chart (page 1)",
              "Adding it up: makes and attempts by zone, so you get a made % for the paint, the mid-range and each three-point spot",
              "A parent on the bench — tally marks, no drawing"
            ],
            [
              "Game chart (page 2)",
              "Seeing the pattern: every attempt marked where it happened, with the shooter's number",
              "An injured player or a parent"
            ],
            [
              "Quarter charts (page 3)",
              "Seeing what changes: lay four courts side by side and watch shot selection fall apart in the fourth",
              "Same person, new box each quarter"
            ],
            [
              "Shooting chart (page 4)",
              "Practice, not games: 10 shots from five spots, makes out of 10 per player, charted every two weeks",
              "The coach, at practice"
            ]
          ]
        }
      },
      {
        "h2": "The 12 zones, and what a good youth chart looks like"
      },
      {
        "p": "The zone chart splits the half court the way a scouting report does: at the rim, the rest of the paint, five mid-range zones, and five three-point zones. That's the split that actually answers a coach's questions, because the value of a shot changes at those lines and nowhere else."
      },
      {
        "table": {
          "headers": [
            "Zones",
            "Where",
            "Good sign",
            "Bad sign"
          ],
          "rows": [
            [
              "1–2",
              "At the rim and the paint",
              "Most of your attempts and most of your makes live here",
              "Attempts are here but makes aren't — finishing, not shot selection, is the problem"
            ],
            [
              "3–7",
              "Mid-range: baselines, wings, top of the key",
              "A few attempts from players who've earned them",
              "The cloud of X's. Long twos are the lowest-value shot on the floor and the one youth teams take most"
            ],
            [
              "8–9",
              "Corner threes",
              "Open corner looks that came from a drive-and-kick",
              "Zero attempts — your offense never gets the ball there"
            ],
            [
              "10–12",
              "Wing and top threes",
              "Taken in rhythm, off a pass",
              "Taken off the dribble with 20 seconds left on the clock"
            ]
          ]
        }
      },
      {
        "p": "A healthy youth chart is heavy in zones 1 and 2, light in zones 3 through 7, and shows a few makes in 8 and 9. If your chart is the opposite — X's everywhere in the mid-range, nothing at the rim — the offense isn't getting the ball where it scores, and no shooting drill will fix that. That's a sets problem, not a shooter problem."
      },
      {
        "h2": "How to mark it"
      },
      {
        "p": "Game chart: circle for a make, X for a miss, jersey number next to the mark. That's the whole system. A parent on the bench can keep it after thirty seconds of instruction, and unlike a stat sheet it captures the thing box scores hide — location. Ten misses spread around the arc and ten misses all from the same broken corner possession are very different problems, and only the chart can tell them apart."
      },
      {
        "p": "Zone chart: one tally mark in the Attempts column for every shot, and another in the Makes column if it drops. At the half, divide. Youth teams rarely take more than 50 shots a game, so the tally is faster than drawing and the percentages are ready before the kids are back on the floor."
      },
      {
        "h2": "What one game of marks tells you"
      },
      {
        "p": "Three things show up almost immediately. Shot selection: a cloud of X's from long two-point range is the classic youth-team disease, and seeing it on paper convinces kids in a way yelling never does. Where your points live: most youth teams score in a small area — usually the paint — and the chart tells you whether your offense is actually getting the ball there. And who's hunting bad shots: numbers next to the marks make the conversation specific instead of personal."
      },
      {
        "h2": "Turn the game chart into practice: the shooting chart"
      },
      {
        "p": "The game chart tells you which shots to stop taking. The shooting chart on page 4 tells you which ones to keep practicing until they're back on the menu. Five spots — both corners, both wings, top — ten shots each, partner rebounds and counts, makes out of ten go in the box. Tick the distance (free-throw line, mid-range, or three) so weeks compare. The rule that makes it useful: under 4 of 10 from a spot in practice means that shot is off the menu in games, and the kid knows it because he charted it himself. Run it every two weeks; the trend matters more than any one day."
      },
      {
        "h2": "The film session without film"
      },
      {
        "p": "Nobody has game film at the rec level, but a shot chart on the whiteboard is eighty percent of one. Lay the quarter charts side by side at practice and let players find the pattern themselves — where did we score, where did we miss, what changed in the fourth. Then build the week's practice around the answer: if the chart says paint points, you drill finishing; if it says corner threes nobody rebounds, you fix the shot selection first."
      },
      {
        "h2": "Chart the shots, score the game live"
      },
      {
        "p": "The chart covers where — My-Team Sports covers everything else. The live basketball scoreboard tracks the score from your phone while parents follow along on the team site, the Coach's Playbook draws the sets that get the ball to zones 1, 2, 8 and 9, and the AI assistant coach turns what the chart told you into a practice plan. Print the chart, clip it to the bench, done."
      },
      {
        "p": "Or skip the pen. The same shot chart is in the app for basketball teams: whoever has the phone taps the court where each shot was taken, then Made or Missed, and the shooter's number if they caught it. The same 12 zones add themselves up, by quarter and by player, every game goes into a season chart, and the page prints with the marks and the zone table on it."
      }
    ],
    "related": [
      {
        "href": "/blog/basketball-play-designer",
        "label": "Basketball Play Designer",
        "note": "Draw and print the plays that create good shots"
      },
      {
        "href": "/blog/basketball-live-scoreboard-app",
        "label": "Basketball Live Scoreboard",
        "note": "Score the game from your phone"
      },
      {
        "href": "/blog/basketball-rotation-chart",
        "label": "Basketball Rotation Chart",
        "note": "Fair minutes, planned before tipoff"
      },
      {
        "href": "/blog/basketball-drills-for-beginners",
        "label": "Basketball Drills for Beginners",
        "note": "Fix what the chart found"
      }
    ],
    "faqs": [
      {
        "q": "How do you fill out a basketball shot chart?",
        "a": "Mark every attempt on the court diagram where it was taken: a circle for a make, an X for a miss, with the shooter's jersey number next to the mark. On a zone chart, add a tally mark under Attempts for every shot and under Makes when it drops, then divide at halftime. Use one chart per game, or the per-quarter page for more detail."
      },
      {
        "q": "What is a zone shot chart?",
        "a": "A shot chart that divides the half court into scoring zones — at the rim, the paint, mid-range areas, and three-point spots — and records makes and attempts per zone instead of individual dots. It's the format scouting reports use, because it gives you a shooting percentage for each area of the floor after one game."
      },
      {
        "q": "What does a shot chart tell you?",
        "a": "Three things a box score can't: shot selection (are you living in the low-value long-two zone), where your points actually come from, and which players are taking shots outside the offense. At the youth level it doubles as a film session — the pattern on paper convinces players faster than a lecture."
      },
      {
        "q": "What's the difference between a shot chart and a shooting chart?",
        "a": "A shot chart records game attempts by location. A shooting chart records practice shooting — a set number of shots from fixed spots, scored as makes out of ten — so you can track whether a player's shot is improving from the spots that matter. The PDF includes both."
      },
      {
        "q": "Who should keep the shot chart?",
        "a": "A parent or a player who isn't dressed that game. The circle/X/jersey-number system takes thirty seconds to learn, and it's one of the best jobs to give an injured player — they watch the game more closely than anyone."
      }
    ]
  },
  {
    "slug": "basketball-tryout-evaluation-form",
    "title": "Basketball Tryout Evaluation Form (Free Printable PDF)",
    "description": "A free printable basketball tryout evaluation form — rate ball handling, shooting, defense, and coachability 1–5, plus a multi-player grid for scoring a full gym.",
    "excerpt": "Rate every player on the same eight skills, keep the paper, and every roster decision becomes explainable.",
    "tag": "Basketball",
    "date": "2026-08-24",
    "updated": "2026-08-24",
    "readingTime": "5 min read",
    "keywords": [
      "basketball tryout evaluation form",
      "basketball tryout score sheet",
      "basketball tryout template",
      "youth basketball tryout evaluation",
      "basketball tryout rating sheet",
      "basketball tryout drills and evaluation"
    ],
    "body": [
      {
        "p": "The hardest conversation in youth basketball isn't with a player — it's with a parent who wants to know why their kid didn't make it. A tryout evaluation form is how that conversation stays short and fair: every player rated on the same skills, by the same scale, on paper you still have in March. This free printable gives you a full single-player form plus a grid for scoring a whole gym."
      },
      {
        "download": {
          "href": "/downloads/basketball-tryout-evaluation.pdf",
          "label": "Basketball Tryout Evaluation Form (printable PDF)",
          "note": "Single-player form with 8 rated skills and notes, plus a 15-player quick grid for full-gym scoring. Free, no email required."
        }
      },
      {
        "h2": "The eight things to rate"
      },
      {
        "table": {
          "headers": [
            "Skill",
            "What to watch for"
          ],
          "rows": [
            [
              "Ball handling",
              "Head up under pressure — not the crossover, the eyes"
            ],
            [
              "Shooting form",
              "Mechanics and footwork, not whether it went in today"
            ],
            [
              "Finishing",
              "Both hands at the rim, contact doesn't end the play"
            ],
            [
              "Passing",
              "Sees the open teammate before the defense does"
            ],
            [
              "On-ball defense",
              "Slides without crossing feet, stays down in a stance"
            ],
            [
              "Rebounding & athleticism",
              "Pursues the ball out of area; second jump"
            ],
            [
              "Game sense",
              "Spacing, cuts, decisions in scrimmage — the unteachable tell"
            ],
            [
              "Coachability & effort",
              "Eye contact during instruction, sprints in the boring drills"
            ]
          ]
        }
      },
      {
        "h2": "Run the tryout so the numbers mean something"
      },
      {
        "p": "The form is only as fair as the tryout underneath it. Number every player with tape or pinnies so evaluators score jerseys, not names. Run the same station sequence for every group — handling, shooting, defense, then scrimmage — so player twelve gets judged on the same drills as player one. And use at least two evaluators scoring independently; where your sheets disagree is exactly where to watch the scrimmage closer. Rate shooting on form, not makes: a nervous ten-year-old's percentage on one Tuesday tells you nothing, but their footwork does."
      },
      {
        "h2": "After the last whistle"
      },
      {
        "p": "Total the scores, sort the grid, and make the easy calls first — the top group and the clear cuts. Spend your time on the middle, and let game sense and coachability break the ties; skills catch up to attitude, rarely the reverse. Then keep every form. When a parent calls, you're reading from the same sheet every kid was scored on — and next season, the kid who missed the cut gets a specific answer about what to work on instead of a shrug."
      },
      {
        "h2": "Roster picked — now put it somewhere"
      },
      {
        "p": "The day after tryouts, the real season admin starts. With My-Team Sports, you paste the roster in, the schedule goes up on a team site parents open like an app, the live scoreboard covers game night, and the AI assistant coach builds practice plans around exactly the gaps the tryout exposed. The form finds the team; the site runs it."
      }
    ],
    "related": [
      {
        "href": "/blog/basketball-practice-plan-template",
        "label": "Basketball Practice Plan Template",
        "note": "The first week of practice, ready to print"
      },
      {
        "href": "/blog/basketball-drills-for-beginners",
        "label": "Basketball Drills for Beginners",
        "note": "Station-ready tryout drills"
      },
      {
        "href": "/blog/basketball-depth-chart-template",
        "label": "Basketball Depth Chart",
        "note": "Turn the tryout grid into a rotation"
      }
    ],
    "faqs": [
      {
        "q": "What should a basketball tryout evaluation form include?",
        "a": "Player identification (number, name, age or grade), a consistent rating scale — 1 to 5 works — across a fixed set of skills like ball handling, shooting form, finishing, passing, defense, rebounding, game sense, and coachability, plus space for notes and an overall recommendation."
      },
      {
        "q": "How do you score basketball tryouts fairly?",
        "a": "Same drills for every group, numbered players so evaluators score jerseys rather than reputations, at least two evaluators scoring independently, and ratings anchored to what you watched — form and decisions — rather than makes and misses on one nervous afternoon. Keep the forms afterward so decisions are documentable."
      },
      {
        "q": "How many evaluators do you need for a tryout?",
        "a": "Two is the practical minimum — independent scores catch personal bias, and where they disagree tells you who to watch in the scrimmage. For big tryouts, one evaluator per station plus one floating on scrimmage play works well with the multi-player grid."
      }
    ]
  },
  {
    slug: "hockey-line-chart-template",
    title: "Hockey Line Chart Template (Free Printable PDF)",
    description:
      "A free printable youth hockey line chart template — four forward lines, three defensive pairs, and goalies on one sheet you can fill in before you get to the rink.",
    excerpt:
      "Four forward lines, three D pairs, and your goalies on one page — set the lines at the kitchen table, not in the locker room.",
    tag: "Hockey",
    date: "2026-08-07",
    updated: "2026-08-07",
    readingTime: "4 min read",
    keywords: ["hockey line chart template", "printable hockey line chart", "youth hockey lines sheet", "hockey line up sheet pdf", "hockey forward lines template"],
    body: [
      { p: "Every hockey coach builds the same sheet before every game, and most of them build it twice — once on a napkin at home and again on the locker room whiteboard because the napkin is in a coat pocket. This free printable line chart gives you four forward lines, three defensive pairs, and your goalies on one page, so the lines you thought about on Tuesday are the lines you actually roll on Saturday." },
      { download: { href: "/downloads/hockey-line-chart.pdf", label: "Hockey Line Chart Template (printable PDF)", note: "Four forward lines, three D pairs, two goalies, plus special teams and notes. Free, no email required." } },
      { h2: "What is on the sheet" },
      { p: "Four forward lines with a left wing, center, and right wing on each; three defensive pairs; and two goalie slots. Underneath there is room for a power play unit, a penalty kill unit, and notes — because the questions that actually cost you a game are \"who is out there down a goal with a minute left?\" and \"who takes the draw in our own end?\", and those get answered before warmups or not at all." },
      { h2: "Building lines for a youth team" },
      { p: "Resist the urge to stack a super line. At the youth level a top-heavy roster loses games in the second and third periods, because the fourth line you never developed has to play anyway. The version that holds up is balanced: spread your strongest skaters so every line has someone who can carry the puck out of the zone, and pair a steadier defender with a rangier one rather than putting both of your best on the same shift." },
      { p: "Centers matter more than wings at this age. A center who backchecks and can win a draw makes the other two players on that line look better, so start by picking your four centers, then build wings around them." },
      { h2: "Roll your lines, do not match them" },
      { p: "Line matching — chasing the other team's best players with your own — is a habit borrowed from watching pro hockey, and it is close to useless in youth leagues. It burns your top players out by the third period, it visibly benches everyone else, and it teaches your fourth line that they are there to fill time. Roll the lines in order and change every forty-five seconds or so. Short shifts and predictable rotation give you fresher legs late and far fewer parent conversations in the lobby." },
      { p: "If your league carries a minimum-play rule, the line chart is the document that proves you met it. Fill it in before the game and it is a plan; fill it in after, and it is a reconstruction." },
      { h2: "When the paper sheet meets a live one" },
      { p: "Paper is right for the bench boards, but it cannot tell the parent who could not get to the rink what the score is. If you run your team on My-Team Sports, your roster, schedule with rink addresses and RSVPs, and the live score by period all live on one page your whole team shares with a single link — and you can draw and print your breakouts and faceoff plays from the Coach's Playbook. Print this chart as the bench copy." },
    ],
    related: [
      { href: "/blog/hockey-stat-sheet-template", label: "Hockey Stat Sheet", note: "Points, plus/minus and a shot chart" },
      { href: "/blog/hockey-shift-chart-template", label: "Hockey Shift Chart Template", note: "Track ice time period by period" },
      { href: "/blog/hockey-practice-plan-template", label: "60-Minute Hockey Practice Plan", note: "Station-based, free printable" },
      { href: "/sports/hockey-team-website", label: "Hockey Team Website", note: "Roster, live scores, and stats in one link" },
    ],
    faqs: [
      { q: "How do you make a hockey line chart?", a: "List four forward lines with a center and two wings each, then three defensive pairs and your goalies. Add a power play and penalty kill unit underneath. Fill it in before the game so line changes during play are a rotation, not a decision." },
      { q: "How many lines does a youth hockey team run?", a: "Most youth teams dress twelve to fifteen skaters, which is three or four forward lines and two or three defensive pairs. With three lines you are changing more often; with four, shifts are shorter and legs stay fresher into the third period." },
      { q: "Should a youth hockey coach match lines?", a: "Generally no. Rolling lines in a fixed order keeps ice time even, keeps players fresh, and develops your whole roster. Line matching concentrates minutes on a few players and stalls the development of everyone else." },
      { q: "How long should a youth hockey shift be?", a: "About forty to sixty seconds. Shorter shifts mean harder skating, quicker recovery on the bench, and more even ice time across the roster than long shifts do." },
    ],
  },
  {
    slug: "hockey-shift-chart-template",
    title: "Hockey Shift Chart Template (Free Printable PDF)",
    description:
      "A free printable hockey shift chart for tracking ice time period by period — see who is getting short-changed before a parent tells you.",
    excerpt:
      "A shift-by-shift grid for all three periods, so equal ice time is something you can prove instead of something you hope.",
    tag: "Hockey",
    date: "2026-08-07",
    updated: "2026-08-07",
    readingTime: "4 min read",
    keywords: ["hockey shift chart template", "printable hockey ice time tracker", "youth hockey ice time sheet", "hockey shift tracker pdf", "equal ice time hockey"],
    body: [
      { p: "Ask any youth hockey coach whether ice time is even across the roster and they will say yes. Ask them to prove it and the conversation changes. This free printable shift chart is the proof: a grid where a parent or assistant marks each player's shifts through all three periods, so at the buzzer you know exactly who played and who did not." },
      { download: { href: "/downloads/hockey-shift-chart.pdf", label: "Hockey Shift Chart Template (printable PDF)", note: "Roster down the side, shift boxes across three periods, running totals. Free, no email required." } },
      { h2: "What is on the sheet" },
      { p: "Every player down the left side, with a row of shift boxes for each period and a totals column at the far right. One person on the bench — an assistant, a parent, a sibling old enough to pay attention — puts a tick in the box each time a player goes over the boards. That is the whole system. It takes no hockey knowledge to run, which is exactly why it gets run consistently." },
      { h2: "Why the tally beats your memory" },
      { p: "Ice time drifts without anyone intending it. A line gets a power play, then the shift right after, then the coach leaves them out because the puck is in the offensive zone and a change feels risky. Three of those in a period and one line has played half again as much as another, and nobody on the bench noticed — least of all the coach, who was watching the puck." },
      { p: "The chart makes the drift visible while you can still fix it. Glance at the totals between the second and third period and you know who to double-shift and who to sit for a rotation, before the game ends and the math becomes an argument." },
      { h2: "Reading it after the game" },
      { p: "Two numbers matter. The gap between your most-played and least-played skater tells you whether the rotation held: inside three or four shifts is a well-run bench, anything past six or seven and a kid on your team knows they are being benched even if you have not said so. The second is the trend across periods — if the spread widens in the third, you are shortening the bench under pressure, which is the single most common habit that drives families out of youth hockey." },
      { h2: "From the clipboard to the team page" },
      { p: "The chart lives on the bench, but the season lives somewhere else. If you run your team on My-Team Sports, the roster, the schedule with rink addresses and RSVPs, the live score by period, and your season stats all sit on one page that parents open with a link and a passcode — no app, no account, and no charge to them ever. Print this sheet for the bench and let the site handle everything after the handshake line." },
    ],
    related: [
      { href: "/blog/hockey-score-sheet-template", label: "Hockey Score Sheet", note: "Goals, assists and penalties" },
      { href: "/blog/hockey-line-chart-template", label: "Hockey Line Chart Template", note: "Four lines, three D pairs, one page" },
      { href: "/blog/hockey-practice-plan-template", label: "60-Minute Hockey Practice Plan", note: "Station-based, free printable" },
      { href: "/blog/basketball-rotation-chart", label: "Basketball Rotation Chart", note: "The same equal-minutes idea, on a court" },
    ],
    faqs: [
      { q: "How do you track ice time in youth hockey?", a: "The simplest reliable method is a paper shift chart: list the roster down one side and tick a box each time a player goes over the boards, with a column per period. It needs no hockey knowledge to run, so an assistant or a parent can keep it every game." },
      { q: "How much ice time should a youth hockey player get?", a: "At the developmental levels the goal is roughly even shifts across all skaters. A practical benchmark is keeping the gap between your most-played and least-played skater inside three or four shifts per game." },
      { q: "What is a fair way to handle a shortened bench?", a: "Decide before the game rather than in the third period. If you plan to shorten the bench in a specific situation — a late penalty kill, for example — say so to the team beforehand so it reads as a role, not a benching." },
      { q: "Does a shift chart work for house league and travel teams?", a: "Yes. House leagues often carry a minimum-play rule the chart documents directly, and travel teams use it to catch the ice-time drift that happens when special teams and momentum start driving line changes." },
    ],
  },
  {
    slug: "hockey-practice-plan-template",
    title: "60-Minute Hockey Practice Plan Template (Free Printable PDF)",
    description:
      "A free printable 60-minute youth hockey practice plan template built around stations and small-area games, so a full sheet of ice never has twenty kids standing in one line.",
    excerpt:
      "Ice is the most expensive hour in youth sports. This station-based template makes sure you use all of it.",
    tag: "Hockey",
    date: "2026-08-07",
    updated: "2026-08-07",
    readingTime: "5 min read",
    keywords: ["hockey practice plan template", "youth hockey practice plan pdf", "60 minute hockey practice plan", "printable hockey practice template", "hockey station practice plan"],
    body: [
      { p: "Ice is the most expensive hour in youth sports, and the classic drill — twenty kids in one line at the blue line, one skater going at a time — wastes most of it. This free printable plan is built the other way: the sheet is split into zones, small groups rotate through stations, and almost everybody is moving almost all the time." },
      { download: { href: "/downloads/hockey-practice-plan.pdf", label: "60-Minute Hockey Practice Plan Template (printable PDF)", note: "Timed blocks, three station boxes, small-area game, and a notes column. Free, no email required." } },
      { h2: "How the hour is laid out" },
      { p: "Five minutes of free skate and edges as players come on. Ten minutes of a full-ice warmup that touches the puck early rather than skating laps. Then the core: thirty minutes of three stations running at once in the three zones, groups rotating every ten minutes. Ten minutes of a small-area game to finish, and five minutes of a cool-down and a short talk while everyone can still hear you." },
      { p: "The plan has a blank column beside each block. Write the drill name and the one coaching point you actually intend to say — one, not four. A practice where every player hears the same single cue three times teaches more than one where they hear twelve different cues once." },
      { h2: "Why stations, not lines" },
      { p: "Running three stations in three zones roughly triples the repetitions each player gets in the same hour, and it solves the discipline problem at the same time — kids standing in a long line find something else to do, and it is rarely hockey. It also means one coach never has to hold the attention of the whole group; each coach owns a zone and a drill and can actually teach." },
      { p: "At the younger ages, cross-ice and half-ice work is not a compromise for lack of space; it is the point. A smaller surface puts the puck on every stick more often, forces quicker decisions, and produces more of the battles along the boards that actual games are made of." },
      { h2: "The small-area game is not the reward" },
      { p: "It is common to finish with a scrimmage and treat it as the fun part after the real work. Flip that. A three-on-three in one zone with a two-touch rule or no offside is where the skills from the stations get used under pressure, and it is the closest thing to a game your practice contains. Protect those ten minutes; cut a station before you cut them." },
      { h2: "Keeping the season straight" },
      { p: "One printed plan runs one practice. The rest of the season — who is coming, which rink, what time the ice actually starts, and what happened last game — is where hockey families lose track. If you run your team on My-Team Sports, the schedule with rink addresses and RSVPs, the roster, the live score by period, photos, and your breakouts drawn in the Coach's Playbook all sit on one page anyone on your team opens with a link. Parents never install an app, never make an account, and never pay." },
    ],
    related: [
      { href: "/blog/hockey-line-chart-template", label: "Hockey Line Chart Template", note: "Four lines, three D pairs, one page" },
      { href: "/blog/hockey-shift-chart-template", label: "Hockey Shift Chart Template", note: "Track ice time period by period" },
      { href: "/sports/hockey-team-website", label: "Hockey Team Website", note: "Roster, live scores, and stats in one link" },
    ],
    faqs: [
      { q: "How long should a youth hockey practice be?", a: "Most youth ice slots run fifty to sixty minutes. Plan the whole slot in timed blocks — a five-minute overrun at the start is five minutes stolen from the end, because the next team is already at the door." },
      { q: "What is a station-based hockey practice?", a: "The ice is divided into zones, each with its own coach and drill, and small groups rotate through on a timer. Every player gets far more repetitions than in a single-line full-ice drill, and each coach only has to manage a handful of kids at a time." },
      { q: "Why is cross-ice hockey used for younger players?", a: "A smaller playing surface puts the puck on each player's stick far more often, shortens the distance decisions have to be made in, and creates more puck battles. It develops skills faster than full ice at ages where players cannot yet cover the full sheet." },
      { q: "How many coaches do you need for a station practice?", a: "Three is comfortable — one per zone. Two works if one station is self-running, like a skills course players can cycle through without instruction. A parent volunteer can run a timer and rotate groups even without hockey experience." },
    ],
  },
  {
    slug: "baseball-lineup-card-template",
    title: "Baseball Lineup Card Template (Free Printable PDF)",
    description:
      "A free printable baseball lineup card template with batting order, defensive positions by inning, and a substitutes section — sized for youth and Little League game day.",
    excerpt:
      "Batting order, positions by inning, and subs on one card — set your lineup in the kitchen, not at the fence.",
    tag: "Baseball",
    date: "2026-08-04",
    updated: "2026-08-04",
    readingTime: "4 min read",
    keywords: ["baseball lineup card template", "printable baseball lineup card", "baseball batting order template", "youth baseball lineup card", "little league lineup card pdf"],
    body: [
      { p: "The lineup card is the one piece of paper every baseball coach touches every single game. This free printable gives you the batting order, each player's defensive position inning by inning, and a substitutes section on a single card — so the dugout question is never \"who's up?\" or \"where am I playing?\" again." },
      { download: { href: "/downloads/baseball-lineup-card.pdf", label: "Baseball Lineup Card Template (printable PDF)", note: "Batting order 1–12, positions for six innings, and a subs section. Free, no email required." } },
      { h2: "What is on the card" },
      { p: "Twelve batting slots (enough for a continuous order), a position box for each of six innings, and space for substitutes and notes. Print two copies — one for your dugout, one for the opposing coach or scorekeeper — and the pre-game exchange takes ten seconds." },
      { h2: "Setting a youth batting order" },
      { p: "Most youth and Little League programs bat a continuous order — every kid on the roster hits, and defense rotates separately. If your league uses a traditional nine-player order instead, the classic shape still works: contact hitters who get on base at the top, your best all-around hitter third, power in the fourth and fifth spots. At younger ages, resist over-engineering it; rotating the order across the season teaches more than optimizing it ever will." },
      { h2: "Plan the defense by inning, not by game" },
      { p: "The inning columns are the real coaching tool. Fill every inning before the game starts and you have already answered the hard questions: who sits when, who gets an infield inning, and whether your minimum-play rules are met — before a parent asks. A good rule of thumb is no player sits two innings in a row, and every player sees the infield at least once every couple of games." },
      { h2: "When the paper card meets a live one" },
      { p: "Paper is perfect for the dugout fence, but it can't tell you whether Saturday's lineup keeps everyone inside your league's playing-time rules. If you run your team on My-Team Sports, you can build the lineup online, keep score play by play from your phone, and let the AI lineup advisor suggest a batting order and defensive rotation from your roster — then print this card as the dugout copy." },
    ],
    related: [
      { href: "/blog/baseball-game-plan-template", label: "Baseball Game Plan", note: "Pitching plan, signs and subs" },
      { href: "/blog/baseball-score-sheet-template", label: "Baseball Score Sheet", note: "Scorebook page plus a simple sheet" },
      { href: "/blog/youth-baseball-practice-plan", label: "90-Minute Baseball Practice Plan", note: "Free reusable template" },
      { href: "/blog/baseball-scorekeeping-app", label: "Baseball Scorekeeping App", note: "Play-by-play scoring from your phone" },
    ],
    faqs: [
      { q: "How do you fill out a baseball lineup card?", a: "List the batting order top to bottom, add each player's starting defensive position, then fill the position boxes for later innings so substitutions are planned before the game. Note eligible substitutes at the bottom and give a copy to the opposing coach or scorekeeper." },
      { q: "What is a continuous batting order?", a: "Every player on the roster is in the batting order all game, even while sitting out on defense. Most youth and Little League divisions use it because it guarantees every kid hits and removes pinch-hitting complexity." },
      { q: "How many players should be in a youth baseball lineup?", a: "With a continuous order, everyone on the roster bats — commonly 10 to 12 players. Nine play defense at a time, so the inning-by-inning position boxes are where you plan fair rotation for the rest." },
    ],
  },
  {
    slug: "basketball-depth-chart-template",
    title: "Basketball Depth Chart Template (Free Printable PDF)",
    description:
      "A free printable basketball depth chart template with starters and backups for all five positions, plus a quarter-by-quarter rotation plan for managing playing time.",
    excerpt:
      "All five positions with starters and backups, plus a quarter-by-quarter rotation grid — your bench decisions made before tip-off.",
    tag: "Basketball",
    date: "2026-08-04",
    updated: "2026-08-04",
    readingTime: "4 min read",
    keywords: ["basketball depth chart template", "basketball depth chart printable", "basketball position chart", "youth basketball rotation plan", "basketball lineup template"],
    body: [
      { p: "A depth chart answers the question that decides close youth games: who comes in when a starter is tired, in foul trouble, or having a rough night. This free printable lays out starters, second string, and third string for all five positions, plus a quarter-by-quarter rotation grid — so your substitutions are decisions you already made, not sideline improvisation." },
      { download: { href: "/downloads/basketball-depth-chart.pdf", label: "Basketball Depth Chart Template (printable PDF)", note: "All five positions with three strings, a quarter-by-quarter rotation plan, and a notes section. Free, no email required." } },
      { h2: "What is in it" },
      { p: "The top grid ranks your roster by position — point guard through center, starter to third string. The bottom grid plans who is on the floor each quarter. Together they turn playing-time management from mental math into a piece of paper on your clipboard." },
      { h2: "How to build the chart" },
      { p: "Start with your point guards: at youth level, ball-handling is the scarcest skill, so know your second and third options before you need them. Then slot the rest by role rather than height alone — your best rebounder backs up the center spot even if she plays forward when both are in. Cross-train on purpose: every player should know two positions, because foul trouble never respects your chart." },
      { h2: "The rotation grid is the fairness tool" },
      { p: "Youth basketball's constant complaint is playing time, and the fix is planning it in ink. Fill the quarter grid before the game so every kid can see when they play. A simple pattern like equal halves — each player sits one full quarter, no one sits two — is easy to run from this sheet and easy to defend to a parent, because it's written down." },
      { h2: "Keep it current" },
      { p: "Rosters shift fast during a season; re-rank the chart every couple of weeks, not once in November. If you run your team on My-Team Sports, your roster and schedule already live online, the free live scoreboard keeps parents updated during games, and the printable rotation chart pairs with this one for equal-minutes tracking." },
    ],
    related: [
      { href: "/blog/basketball-rotation-chart", label: "Basketball Rotation Chart", note: "Equal playing time, printable" },
      { href: "/blog/basketball-positions-explained", label: "Basketball Positions Explained", note: "All five spots, plain English" },
      { href: "/blog/basketball-practice-plan-template", label: "Basketball Practice Plan Template", note: "Free printable template" },
    ],
    faqs: [
      { q: "What is a depth chart in basketball?", a: "It is a chart listing all five positions with the players ranked behind each spot — starter, second string, third string. Coaches use it to plan substitutions, cover foul trouble, and manage playing time before the game starts." },
      { q: "How is a depth chart different from a rotation chart?", a: "The depth chart ranks who backs up whom at each position; the rotation chart schedules who is on the floor minute by minute or quarter by quarter. This template includes both — the ranking on top, a quarter-by-quarter plan below." },
      { q: "How do you manage playing time in youth basketball?", a: "Decide it before the game. Fill in the quarter-by-quarter grid so every player knows when they play, use a simple rule like no one sits two quarters in a row, and adjust the written plan — not your memory — when foul trouble forces a change." },
    ],
  },
  {
    slug: "softball-lineup-card-template",
    title: "Softball Lineup Card Template (Free Printable PDF)",
    description:
      "A free printable softball lineup card template with batting order, positions by inning, and DP/FLEX rows — ready for fastpitch and youth softball game day.",
    excerpt:
      "Batting order, positions by inning, and DP/FLEX rows on one printable card — built for fastpitch game day.",
    tag: "Softball",
    date: "2026-08-04",
    updated: "2026-08-04",
    readingTime: "4 min read",
    keywords: ["softball lineup card template", "printable softball lineup card", "fastpitch lineup card", "softball batting order template", "dp flex softball lineup"],
    body: [
      { p: "Softball lineup cards have one wrinkle baseball's don't: the DP/FLEX rule. This free printable handles it — batting order, defensive positions inning by inning, a substitutes section, and dedicated DP and FLEX rows so the one rule that confuses every new fastpitch coach is right there on the card instead of argued at the plate meeting." },
      { download: { href: "/downloads/softball-lineup-card.pdf", label: "Softball Lineup Card Template (printable PDF)", note: "Batting order 1–12, positions for six innings, subs section, and DP/FLEX rows. Free, no email required." } },
      { h2: "What is on the card" },
      { p: "Twelve batting slots for a continuous or traditional order, position boxes for six innings, DP and FLEX rows, and space for subs and notes. Print two copies and the pre-game card exchange is done in seconds." },
      { h2: "DP/FLEX in one paragraph" },
      { p: "The DP (designated player) bats but doesn't have to play defense; the FLEX plays defense but doesn't bat. They are linked: the FLEX can only enter the batting order in the DP's spot. Most coaches use it to get a big bat in the order for a defensive specialist — often the pitcher or catcher. Write both names on the card at the start; you can't add a DP/FLEX pair mid-game." },
      { h2: "Setting the order and the rotation" },
      { p: "In youth rec ball, a continuous order where everyone bats is the norm — fill all twelve slots and rotate defense separately. For tournament fastpitch, the classic shape holds: on-base speed at the top, your best hitter third, power behind her. Use the inning columns to plan defense before the game: no one sits twice in a row, everyone touches the infield across a couple of games, and your playing-time answers are already in ink when a parent asks." },
      { h2: "From paper card to live lineup" },
      { p: "The paper card runs the dugout; the season runs better online. With My-Team Sports you can build the lineup from your roster, score the game play by play from your phone, and let the AI lineup advisor suggest a batting order and rotation — then print this card as the copy that lives on the fence." },
    ],
    related: [
      { href: "/blog/softball-depth-chart-template", label: "Softball Depth Chart", note: "Every position two deep" },
      { href: "/blog/baseball-lineup-card-template", label: "Baseball Lineup Card Template", note: "The baseball version of this card" },
      { href: "/blog/softball-scorekeeping-app", label: "Softball Scorekeeping App", note: "Play-by-play scoring from your phone" },
      { href: "/blog/live-scorekeeping-every-sport", label: "Live Scorekeeping", note: "Every sport, one scoreboard" },
    ],
    faqs: [
      { q: "What is the DP/FLEX rule in softball?", a: "The DP (designated player) hits but is not required to play defense, and the FLEX plays defense but does not bat. They are linked positions: the FLEX may only bat by taking the DP's spot in the order. You must declare both on the lineup card before the game — you cannot add the pair later." },
      { q: "How do you fill out a softball lineup card?", a: "List the batting order, each player's starting position, and your DP and FLEX if you use them. Fill the position boxes for later innings so rotation and playing-time rules are planned in advance, and note eligible substitutes at the bottom." },
      { q: "Does everyone bat in youth softball?", a: "Most youth rec leagues use a continuous batting order where the whole roster hits and defense rotates separately. Tournament fastpitch typically uses a nine-player order (ten with a DP), with listed substitutes — check your league or sanctioning body's rules." },
    ],
  },
  {
    "slug": "flag-football-positions-5v5",
    "title": "5v5 Flag Football Positions Explained (With Printable Cheat Sheet)",
    "description": "Every 5v5 flag football position explained — offense and defense roles, who should play where, and a free printable cheat sheet with a lineup card for game day.",
    "excerpt": "Who plays where in 5v5, what each spot actually does, and a printable lineup card so every kid knows their job before the snap.",
    "tag": "Flag Football",
    "date": "2026-08-03",
    "updated": "2026-08-03",
    "readingTime": "5 min read",
    "keywords": [
      "flag football positions 5v5",
      "5v5 flag football positions",
      "positions in flag football",
      "what are the 5 positions in flag football",
      "youth flag football positions",
      "flag football positions chart"
    ],
    "body": [
      {
        "p": "5v5 is the format most rec leagues actually play, and it doesn't work like 7-on-7 or tackle — there are no linemen, no tight ends, and every player is an eligible receiver. That changes what \"positions\" even means: they're roles for one play, not identities for a season. Here's what each spot does on both sides of the ball, and who to put where."
      },
      {
        "download": {
          "href": "/downloads/flag-football-5v5-positions.pdf",
          "label": "5v5 Flag Football Positions Cheat Sheet (printable PDF)",
          "note": "Offense and defense roles on one page, plus a blank lineup card for game day. Free, no email required."
        }
      },
      {
        "h2": "The five on offense"
      },
      {
        "table": {
          "headers": [
            "Position",
            "The job",
            "Put here"
          ],
          "rows": [
            [
              "Quarterback",
              "Takes the snap, reads the rush count, throws on time. Can't run past the line in most leagues until the ball is handed off.",
              "Your calmest decision-maker — not always your best athlete"
            ],
            [
              "Center",
              "Snaps, then releases into a short route. The most underused weapon in 5v5 — the checkdown is almost always open.",
              "A kid who wants touches but isn't fast yet"
            ],
            [
              "Receiver (x2)",
              "Runs the called route full speed even when the ball isn't coming. Decoys win flag games.",
              "Your fastest players"
            ],
            [
              "Running back / slot",
              "Motion, handoffs, swing passes — and picks up the rusher when you keep the QB throwing.",
              "Shifty over fast; good hands"
            ]
          ]
        }
      },
      {
        "h2": "The five on defense"
      },
      {
        "p": "Most 5v5 defenses come down to one rusher and four in coverage. The rusher starts seven yards off the ball (check your league) and comes hard every snap — pick a kid who loves the chase. Behind them, play two short defenders over the receivers and two deep safeties in a simple 2-2 shell. Man coverage teaches more but zone survives youth pick plays better; run zone until your team can call switches out loud. The one rule that saves touchdowns: nobody stands behind the deepest defender. Ever."
      },
      {
        "h2": "Rotate roles, not just kids"
      },
      {
        "p": "In tackle football, kids own a position. In 5v5, positions are cheap to rotate — and rotating them is how you find your actual quarterback by week four instead of guessing at practice one. Rotate by halves, not plays: a half at receiver, a half at rusher, and everyone learns why the other jobs matter. The cheat sheet's lineup card has slots for both halves so the rotation is decided before warmups, not argued during them."
      },
      {
        "h2": "Put the plan where parents can see it"
      },
      {
        "p": "Most sideline chaos is really a communication problem — who starts where, who subs when. If you run your team on My-Team Sports, your roster and schedule already live on one site parents open like an app, and the Coach's Playbook draws your flag plays on a proper field. Print the play sheet, clip the lineup card to it, and game day runs itself."
      }
    ],
    "related": [
      {
        "href": "/blog/flag-football-play-sheet-template",
        "label": "Flag Football Play Sheet",
        "note": "Ready-made 5v5 plays, printable"
      },
      {
        "href": "/blog/flag-football-drills-for-beginners",
        "label": "Flag Football Drills for Beginners",
        "note": "First-practice ready"
      },
      {
        "href": "/blog/how-to-coach-youth-flag-football",
        "label": "How to Coach Youth Flag Football",
        "note": "The season, start to finish"
      }
    ],
    "faqs": [
      {
        "q": "What are the 5 positions in 5v5 flag football?",
        "a": "On offense: quarterback, center, two receivers, and a running back or slot. On defense most teams play one rusher and four coverage players — two short, two deep. Every player is an eligible receiver in 5v5; there are no linemen."
      },
      {
        "q": "Does 5v5 flag football have linemen?",
        "a": "No. There are no offensive or defensive linemen in 5v5. The center snaps the ball and immediately becomes a receiver, and the defense rushes from a set-off distance (usually seven yards) instead of lining up on the ball."
      },
      {
        "q": "What position should my fastest player play?",
        "a": "Receiver on offense — speed stresses a youth defense more at receiver than anywhere else. On defense, put your fastest kid at deep safety, where recovery speed erases other mistakes."
      }
    ]
  },
  {
    "slug": "soccer-formations-by-age",
    "title": "Youth Soccer Formations by Age: 7v7, 9v9, and 11v11 (Printable)",
    "description": "The right soccer formation for every age group — 2-3-1 for 7v7, 3-2-3 for 9v9, 4-3-3 for 11v11 — with printable diagrams and why each shape teaches the game.",
    "excerpt": "One reliable shape per format — 7v7, 9v9, 11v11 — plus a printable diagram sheet, and why chasing adult formations backfires with young teams.",
    "tag": "Soccer",
    "date": "2026-08-03",
    "updated": "2026-08-03",
    "readingTime": "6 min read",
    "keywords": [
      "soccer formations",
      "youth soccer formations by age",
      "7v7 soccer formations",
      "9v9 soccer formations",
      "u8 soccer positions",
      "u10 soccer positions",
      "u12 soccer positions"
    ],
    "body": [
      {
        "p": "Youth soccer changes formats as kids grow — 7v7 around U8-U10, 9v9 at U11-U12, full 11v11 from U13 — and every format change resets the question of where everyone should play. The honest answer: at these ages the formation is a teaching tool, not a tactic. Pick one reliable shape per format, keep it all season, and spend your energy rotating kids through it."
      },
      {
        "download": {
          "href": "/downloads/soccer-formations-by-age.pdf",
          "label": "Soccer Formations by Age (printable PDF)",
          "note": "Diagrams for 2-3-1, 3-2-3, and 4-3-3 with each position's job in one line, plus a blank field for your own shape. Free, no email required."
        }
      },
      {
        "h2": "7v7 (U8–U10): play a 2-3-1"
      },
      {
        "p": "Two defenders, three across the middle, one striker. The 2-3-1 gives young players the two concepts that matter at this age — a teammate behind the ball and a teammate ahead of it — without asking anyone to understand offside traps. The wide midfielders do most of the running, so that's where restless legs go. Resist the 3-2-1 with a sweeper: it wins a few more games and teaches a lot less."
      },
      {
        "h2": "9v9 (U11–U12): play a 3-2-3"
      },
      {
        "p": "Three defenders, two central midfielders, three forwards. This is the bridge format — the 3-2-3 introduces real width in attack and asks the two central mids to make actual decisions: who presses, who covers. If your team gets overrun in midfield, a 3-3-2 is the safer version of the same idea. Either way, keep the back three flat and coach your defenders to step, not just drop."
      },
      {
        "h2": "11v11 (U13+): start from a 4-3-3"
      },
      {
        "p": "Four defenders, three midfielders, three forwards. The 4-3-3 is the easiest full-field shape to teach because every lane on the field belongs to someone, and it converts cleanly to the 4-4-2 or 4-2-3-1 they'll meet on older teams. Number the roles before you name kids: it's easier to say \"we need a 6 who wins the ball\" than to reshuffle personalities in midseason."
      },
      {
        "h2": "The age-to-format cheat table"
      },
      {
        "table": {
          "headers": [
            "Age group",
            "Format",
            "Formation",
            "Field players per kid concept"
          ],
          "rows": [
            [
              "U8–U10",
              "7v7",
              "2-3-1",
              "Behind the ball / ahead of the ball"
            ],
            [
              "U11–U12",
              "9v9",
              "3-2-3 (or 3-3-2)",
              "Width in attack, decisions in midfield"
            ],
            [
              "U13+",
              "11v11",
              "4-3-3",
              "Every lane owned, numbered roles"
            ]
          ]
        }
      },
      {
        "h2": "Put the lineup where everyone sees it"
      },
      {
        "p": "A formation only helps if the kids know where they're standing before the whistle. Pair the diagram sheet with a lineup that parents can see: on My-Team Sports your roster, schedule, and game-day lineup live on one team site parents open like an app — no group-text archaeology at 8am Saturday. Set the shape once, post the lineup, and coach the game instead of the sideline."
      }
    ],
    "related": [
      {
        "href": "/blog/soccer-scouting-report-template",
        "label": "Soccer Scouting Report",
        "note": "Chart the other team"
      },
      {
        "href": "/blog/soccer-lineup-formation-sheet",
        "label": "Soccer Lineup & Formation Sheet",
        "note": "Printable game-day sheet"
      },
      {
        "href": "/blog/soccer-positions-explained",
        "label": "Soccer Positions Explained",
        "note": "Every role in plain English"
      },
      {
        "href": "/blog/soccer-substitution-rotation-planner",
        "label": "Substitution Rotation Planner",
        "note": "Equal minutes, planned before kickoff"
      }
    ],
    "faqs": [
      {
        "q": "What is the best formation for 7v7 youth soccer?",
        "a": "A 2-3-1 — two defenders, three midfielders, one striker. It guarantees support behind the ball and a target ahead of it, which are the only two positional ideas most U8-U10 players are ready to use."
      },
      {
        "q": "What formation should a 9v9 team play?",
        "a": "Start with a 3-2-3. It adds real attacking width and asks the central midfielders to make genuine decisions. If you're getting overrun in the middle, a 3-3-2 trades a forward for another midfielder without changing the ideas underneath."
      },
      {
        "q": "Should young players have fixed positions?",
        "a": "No — fix the formation, rotate the kids. Keeping one shape all season gives the team stability while every player learns two or three roles inside it. Fixed positions before U13 mostly optimize for this Saturday at the cost of development."
      }
    ]
  },
  {
    "slug": "special-teams-depth-chart-template",
    "title": "Special Teams Depth Chart Template (Free Printable PDF)",
    "description": "Free printable special teams depth chart — kickoff, kick return, punt, punt return, and FG units on one sheet, with a starter and backup for every spot.",
    "excerpt": "All five kicking units on one printable sheet, a backup for every spot, and the five-minute Friday routine that prevents Saturday scrambles.",
    "tag": "Football",
    "date": "2026-08-03",
    "updated": "2026-08-03",
    "readingTime": "5 min read",
    "keywords": [
      "special teams depth chart template",
      "special teams football positions",
      "special teams depth chart",
      "kickoff return depth chart",
      "punt team depth chart",
      "football depth chart template"
    ],
    "body": [
      {
        "p": "Every coach has a depth chart for offense and defense. Almost nobody has one for special teams — which is why the punt team huddle is eleven kids looking at each other while you burn a timeout. Special teams is a third of the game and the phase where one missing kid does the most damage. This free template puts all five units on one printable sheet, with a starter and a backup for every spot."
      },
      {
        "download": {
          "href": "/downloads/special-teams-depth-chart.pdf",
          "label": "Special Teams Depth Chart Template (printable PDF)",
          "note": "Kickoff, kick return, punt, punt return, and FG/PAT units with starter + backup columns. Free, no email required."
        }
      },
      {
        "h2": "The five units, and the spot that breaks each one"
      },
      {
        "table": {
          "headers": [
            "Unit",
            "The spot that breaks it",
            "Coach it by"
          ],
          "rows": [
            [
              "Kickoff",
              "Contain — the widest lane runner",
              "\"Never let the ball outside you\""
            ],
            [
              "Kick return",
              "Front-line blockers who turn and chase the ball",
              "Block first, watch second"
            ],
            [
              "Punt",
              "The personal protector (last man before the punter)",
              "Count the rush out loud"
            ],
            [
              "Punt return",
              "The returner's fair-catch judgment",
              "Rep the fair catch signal every week"
            ],
            [
              "FG / PAT",
              "The wings — edge rushers come from there",
              "Inside foot back, never chase"
            ]
          ]
        }
      },
      {
        "h2": "Backups matter more here than anywhere"
      },
      {
        "p": "On offense, if your right guard is out you notice at practice. On special teams you notice when the punt snap sails past a kid who's never stood there. Fill the backup column for every single spot — even if the backup is \"same kid as kickoff L3\" — because the sheet's real job is answering \"who goes in?\" in the four seconds you actually have. Youth wrinkle: league minimum-play rules are easiest to satisfy on kicking units, so your backup column is also your playing-time ledger."
      },
      {
        "h2": "The five-minute Friday routine"
      },
      {
        "p": "Once a week, read each unit off the sheet out loud while the kids stand in their spots. That's it. Ten minutes of standing in the right place on Friday saves three timeouts on Saturday, and the sheet turns the drill from memory into roll call. Pair it with your offensive depth chart and roster sheet and the whole game-day binder is three pages."
      },
      {
        "h2": "Keep the chart with the roster"
      },
      {
        "p": "A depth chart drifts the moment a kid misses a week. If your roster lives on My-Team Sports, attendance and roster changes are already tracked on your team site — update the chart from real availability instead of memory, and post the week's units where parents can see who's starting where."
      }
    ],
    "related": [
      {
        "href": "/blog/football-depth-chart-template",
        "label": "Football Depth Chart Template",
        "note": "Offense and defense, printable"
      },
      {
        "href": "/blog/football-roster-template",
        "label": "Football Roster Template",
        "note": "The other page of the binder"
      },
      {
        "href": "/blog/kick-return-depth-chart-template",
        "label": "Kick Return Depth Chart Template",
        "note": "All 11 return spots, starter + backup"
      },
      {
        "href": "/blog/football-positions-explained",
        "label": "Football Positions Explained",
        "note": "Every role in plain English"
      }
    ],
    "faqs": [
      {
        "q": "What positions are on special teams?",
        "a": "Across the five units: kicker, punter, long snapper, holder, returners, a personal protector on punt, wings and a shield on the block units, lane runners with contain responsibility on kickoff, and front-line blockers on returns. Most kids play a different role on each unit, which is exactly why a written chart matters."
      },
      {
        "q": "How do I build a special teams depth chart?",
        "a": "List all five units — kickoff, kick return, punt, punt return, FG/PAT — and assign a starter and backup to every spot before the season. Anchor the specialists first (snapper, kicker, punter, returner), fill lanes with your most reliable tacklers, and read the units out loud once a week so kids know their spots by feel."
      },
      {
        "q": "Do youth teams really need special teams depth charts?",
        "a": "More than varsity teams do. Youth rosters change week to week with absences, and minimum-play rules are easiest to satisfy on kicking units — the chart is how you handle both without burning game-day timeouts."
      }
    ]
  },
  {
    "slug": "football-practice-script-90-minutes",
    "title": "90-Minute Football Practice Script (Free Printable Template)",
    "description": "A complete 90-minute youth football practice script — every period timed and scripted, with a free printable template so practice runs on the clock, not on vibes.",
    "excerpt": "The difference between a plan and a script is the clock. Here's a full 90 minutes, period by period, plus a blank scripted template.",
    "tag": "Football",
    "date": "2026-08-03",
    "updated": "2026-08-03",
    "readingTime": "6 min read",
    "keywords": [
      "90 minute football practice plan",
      "football practice script",
      "football practice schedule template",
      "football practice script template",
      "youth football practice schedule",
      "middle school football practice plan"
    ],
    "body": [
      {
        "p": "A practice plan says what you want to teach. A practice script says what happens at minute 37. That difference is why college staffs script practice to the minute — and why youth practice, which has less time and shorter attention spans, needs a script even more. Here's a full 90 minutes, period by period, and a printable template to script your own."
      },
      {
        "download": {
          "href": "/downloads/football-practice-script-90.pdf",
          "label": "90-Minute Football Practice Script (printable PDF)",
          "note": "The scripted 90 on one page plus a blank period sheet for your own script. Free, no email required."
        }
      },
      {
        "h2": "The scripted 90"
      },
      {
        "table": {
          "headers": [
            "Clock",
            "Period",
            "What's happening"
          ],
          "rows": [
            [
              "0:00–0:10",
              "Dynamic warmup + ball",
              "Jog, skips, form starts — ball in hands by minute 4"
            ],
            [
              "0:10–0:25",
              "Individual (position) period",
              "Split by position group; one skill per group, not three"
            ],
            [
              "0:25–0:35",
              "Group period 1",
              "Blocking fits / route timing — halves of the offense together"
            ],
            [
              "0:35–0:50",
              "Team offense (scripted)",
              "10–12 plays written before practice, run in order"
            ],
            [
              "0:50–1:00",
              "Water + special teams",
              "One unit per practice off the depth chart, standing in spots"
            ],
            [
              "1:00–1:15",
              "Team defense",
              "Pursuit and alignment vs. scout looks, thud tempo"
            ],
            [
              "1:15–1:25",
              "Competitive period",
              "Best-on-best rep the kids look forward to all week"
            ],
            [
              "1:25–1:30",
              "Conditioning + break it down",
              "Short, sprint-based, always ends on time"
            ]
          ]
        }
      },
      {
        "h2": "Script the plays, not just the periods"
      },
      {
        "p": "The team-offense period is where scripting earns its keep: write the 10–12 plays before practice — in the order you'll run them, with the down-and-distance you're pretending — and run the script even when a play fails. Rep the fix tomorrow. Chasing a busted play with six unscripted do-overs is how a 15-minute period becomes 30 and steals your defensive time."
      },
      {
        "h2": "Tempo is the whole trick"
      },
      {
        "p": "Youth practices don't fail from bad drills; they fail from standing around. Three script rules fix most of it: no line deeper than four kids, every period ends on the horn even mid-drill, and water rides along with special teams instead of being its own dead period. If a drill needs long explanations, it's a film-night topic, not a practice period."
      },
      {
        "h2": "Plan the season, script the week"
      },
      {
        "p": "This pairs with our football practice plan template — the plan is your season-level menu of drills and teaching points; the script is this week's 90 minutes on a clock. Write the plan once, script each week from it. If you run your team on My-Team Sports, the AI practice planner drafts the plan side from your roster and sport, and practice times land on the team schedule parents already check."
      }
    ],
    "related": [
      {
        "href": "/blog/football-practice-plan-template",
        "label": "Football Practice Plan Template",
        "note": "The season-level menu this script draws from"
      },
      {
        "href": "/blog/football-play-wristband-template",
        "label": "Play Wristband Template",
        "note": "Call the scripted plays faster"
      },
      {
        "href": "/blog/how-to-coach-youth-football",
        "label": "How to Coach Youth Football",
        "note": "The season, start to finish"
      }
    ],
    "faqs": [
      {
        "q": "How long should a youth football practice be?",
        "a": "90 minutes is the sweet spot for most youth teams — long enough for individual, group, and team periods, short enough that tempo stays high. Under 10 years old, 75 minutes with the same structure works better than a slow 90."
      },
      {
        "q": "What's the difference between a practice plan and a practice script?",
        "a": "A plan lists what you want to teach — drills, emphases, install order. A script assigns it all to the clock: which period, which minute, which 12 offensive plays in which order. Plans set direction; scripts make practice actually end on time."
      },
      {
        "q": "How many plays should we run in a team period?",
        "a": "Script 10–12 plays for a 15-minute team period and run them in order. If a play breaks, note it and move on — the fix becomes tomorrow's script, not five unscripted repeats today."
      }
    ]
  },
  {
    "slug": "how-to-manage-a-youth-sports-team",
    "title": "How to Manage a Youth Sports Team (Without Losing Your Weeknights)",
    "description": "Sports team management, simplified: one home for schedule, roster, and updates — plus a free season checklist that gets a youth team organized in one evening.",
    "excerpt": "The job is really five jobs — schedule, roster, communication, playing time, game day. Here's the system, and a checklist to set it up in one evening.",
    "tag": "Team Management",
    "date": "2026-08-03",
    "updated": "2026-08-03",
    "readingTime": "6 min read",
    "keywords": [
      "sports team management",
      "how to manage a youth sports team",
      "sports team management website",
      "manage sports team online",
      "youth sports team management",
      "team sports app"
    ],
    "body": [
      {
        "p": "Nobody volunteers to manage a youth sports team. You volunteer to coach — and then discover the actual job is five jobs: keeper of the schedule, keeper of the roster, answerer of the same six questions, accountant of playing time, and game-day operations. The coaches who look effortlessly organized aren't working harder; they've stopped doing those five jobs by text message. Here's the system."
      },
      {
        "download": {
          "href": "/downloads/team-season-checklist.pdf",
          "label": "Season Setup Checklist (printable PDF)",
          "note": "Every setup task for a new season on one page — do it in one evening before the first practice. Free, no email required."
        }
      },
      {
        "h2": "Rule one: one home for everything"
      },
      {
        "p": "The failure mode of team management is fragmentation: schedule in one app, photos in a group text, roster in a spreadsheet, directions in last Tuesday's email. Every parent question you answer by text is a symptom of information having no home. Pick one place — a team site parents can open like an app — and enforce a one-line policy all season: \"it's on the team site.\" The first week feels repetitive. By week three the questions stop."
      },
      {
        "h2": "The five jobs, systemized"
      },
      {
        "table": {
          "headers": [
            "The job",
            "By text message",
            "With a system"
          ],
          "rows": [
            [
              "Schedule",
              "\"Wait, is practice moved?\" x 14 parents",
              "One schedule, updates push to everyone"
            ],
            [
              "Roster",
              "A spreadsheet only you can see",
              "Roster on the team site, always current"
            ],
            [
              "Communication",
              "Group text with 212 unread messages",
              "Announcements parents actually see"
            ],
            [
              "Playing time",
              "Mental math mid-game, complaints after",
              "Rotation planned and visible before kickoff"
            ],
            [
              "Game day",
              "\"What field? Who's scoring? Where's the lineup?\"",
              "Alerts, live score, lineup — all posted"
            ]
          ]
        }
      },
      {
        "h2": "What parents actually want"
      },
      {
        "p": "Parents don't want more messages — they want fewer surprises. Where and when, with changes pushed to their phone. Proof their kid is part of it: photos and fair minutes. And no homework: no app to install, no account to create, no thread to scroll. Meet those three and the sideline gets remarkably quiet."
      },
      {
        "h2": "What this looks like on My-Team Sports"
      },
      {
        "p": "This is exactly what My-Team Sports was built for: a coach account creates the team, and parents get a passcode-protected team site with the schedule, roster, photos, live scores, and game-day alerts — no app store, no parent accounts. The AI assistant coach drafts practice plans and pre-game briefings from your actual roster. Setup takes five minutes; the checklist above walks the rest of the season."
      }
    ],
    "related": [
      {
        "href": "/blog/share-team-schedule-and-photos-without-an-app",
        "label": "Schedule & Photos Without an App",
        "note": "How the parent side works"
      },
      {
        "href": "/blog/game-day-alerts-team-notifications",
        "label": "Game-Day Alerts",
        "note": "Rainouts and score updates, pushed"
      },
      {
        "href": "/blog/ai-assistant-coach-for-youth-teams",
        "label": "AI Assistant Coach",
        "note": "Briefings and practice plans from your roster"
      }
    ],
    "faqs": [
      {
        "q": "What's the best way to manage a youth sports team?",
        "a": "Put everything in one place parents can reach without installing anything — schedule, roster, announcements, photos, lineups — and enforce \"it's on the team site\" all season. Fragmentation across texts, emails, and spreadsheets is what makes the job feel like three jobs."
      },
      {
        "q": "Do parents need to download an app?",
        "a": "Not on My-Team Sports. Parents open the team site in their browser and can add it to their home screen like an app — no app store, no accounts. They enter the team passcode once and they're in for the season."
      },
      {
        "q": "How much does a team management site cost?",
        "a": "One low season pass per team (this year's price is on the pricing page), and the AI assistant coach is an optional add-on. Parents always free, unlimited."
      }
    ]
  },
  {
    slug: "football-play-wristband-template",
    title: "Football Wristband Template: Free Play Cards (12-Play PDF)",
    description:
      "Print-ready wrist coach cards for youth and standard wristbands. 12-play numbering for tackle and flag football, with cut lines. Free PDF download.",
    excerpt:
      "Pre-sized insert cards that actually fit the wristband, a 12-play numbering system, and how to call plays without a huddle.",
    tag: "Football",
    date: "2026-08-03",
    updated: "2026-12-31",
    readingTime: "5 min read",
    keywords: ["football play wristband template", "qb wristband template", "printable football play wristband", "flag football wristband plays", "wrist coach insert template"],
    body: [
      { p: "A play wristband turns your loudest coaching problem — getting the play from the sideline into the huddle — into a two-word call. You yell a number, the quarterback reads the card, and your offense is lined up while the defense is still guessing. This free template gives you insert cards pre-sized to fit standard wrist coaches, so you can stop trying to make a spreadsheet print at exactly the right size." },
      { download: { href: "/downloads/football-play-wristband-template.pdf", label: "Football Play Wristband Template (printable PDF)", note: "Pre-sized insert cards in two sizes, a 12-play master sheet, and a numbering guide. Free, no email required." } },
      { h2: "Getting the size right (the part everyone fights with)" },
      { p: "Most youth wrist coaches take an insert around 4.5 by 2.5 inches for the standard three-window style, and smaller youth models run closer to 3.5 by 2.25. The template includes both sizes with cut lines. Print at 100% scale — turn off any \"fit to page\" option — cut inside the lines, and test one card before you cut a whole sheet. Card stock survives a season; paper survives a week. If your league allows it, a strip of clear packing tape works as poor man's lamination." },
      { h2: "A numbering system that kids can actually use" },
      { p: "Keep it to twelve plays. Number runs 1 through 6 and passes 7 through 12, or group by formation so the same column is always the same look. Youth players do not need a code the CIA couldn't break — they need the same twelve plays all season, called the same way every time. Add a color row only when you need a second signal, like flipping the play to the other side." },
      { h2: "Wristbands are a flag football cheat code" },
      { p: "No huddle means more plays per game, and more plays per game means more touches per kid — which is the whole point of flag. Put the wristband on every player, not just the quarterback, and your team can line up and snap in ten seconds. Most flag leagues allow them; check yours, then enjoy running twice the offense of the team across the field." },
      { h2: "Filling it in without losing your evenings" },
      { p: "Use the master sheet in the PDF to lock your twelve plays once — number, formation, play name, and when you'd call it. Then copying the cards is a five-minute job. If you run your team on My-Team Sports, the Coach's Playbook lets you draw the plays themselves on a proper field, then prints them as wristband cards in both sizes and as a numbered play sheet, so the number you call is the same on the wrist and on your clipboard." },
    ],
    related: [
      { href: "/blog/flag-football-play-sheet-template", label: "Flag Football Play Sheet", note: "Ready-made plays to put on the wristband" },
      { href: "/blog/football-practice-plan-template", label: "Football Practice Plan", note: "Free printable template" },
      { href: "/blog/coachs-playbook-draw-and-print-plays", label: "Coach's Playbook", note: "Draw and print your own plays" },
    ],
    faqs: [
      { q: "What size is a QB wristband insert?", a: "The common three-window adult wrist coach takes an insert around 4.5 x 2.5 inches; smaller youth models run about 3.5 x 2.25 inches. Sizes vary slightly by brand, so print one test card at 100% scale and check the fit before cutting a full sheet." },
      { q: "How many plays should a youth football wristband have?", a: "Twelve or fewer. Youth offenses run better with twelve plays everyone knows cold than thirty plays nobody remembers. Use numbers 1-6 for runs and 7-12 for passes so even the call teaches the kids what family the play belongs to." },
      { q: "Are play wristbands legal in flag football?", a: "Most youth flag leagues allow wristbands for every player, and huddle-free offense is one of the biggest advantages you can give a flag team. Check your league rules, then put a card on every wrist, not just the quarterback's." },
    ],
  },
  {
    slug: "soccer-substitution-rotation-planner",
    title: "Soccer Substitution Rotation Planner (Equal Playing Time, Free Printable)",
    description:
      "A free printable soccer substitution rotation planner for youth coaches — plan subs in waves, guarantee every kid fair minutes, and stop doing playing-time math mid-game.",
    excerpt:
      "Plan your subs before kickoff, sub in waves at set clock marks, and let the sheet do the equal-minutes math for you.",
    tag: "Soccer",
    date: "2026-08-03",
    updated: "2026-08-03",
    readingTime: "5 min read",
    keywords: ["soccer substitution rotation", "printable soccer substitution sheet", "equal playing time soccer", "soccer sub rotation chart", "youth soccer substitution planner"],
    body: [
      { p: "Every youth soccer coach has done it: it's the second half, you're trying to track the score, and somewhere in your head a spreadsheet is screaming that Maya has played 12 minutes and Jackson has played 40. The fix isn't better mental math — it's deciding the whole rotation before kickoff and subbing in waves. This free planner does the math part for you." },
      { download: { href: "/downloads/soccer-substitution-rotation-planner.pdf", label: "Soccer Substitution Rotation Planner (printable PDF)", note: "A rotation grid for any roster size plus pre-worked equal-time plans for 7v7, 9v9, and 11v11. Free, no email required." } },
      { h2: "The equal-minutes math, once" },
      { table: { headers: ["Format", "Typical game", "Roster", "Minutes per kid"], rows: [
        ["7v7 (U9-U10)", "50 min", "10 players", "35 min each"],
        ["9v9 (U11-U12)", "60 min", "12 players", "45 min each"],
        ["11v11 (U13+)", "70 min", "15 players", "~51 min each"],
      ] } },
      { p: "Total minutes on the field equals game length times players on the field. Divide by roster size and that's what fair looks like. The planner's pre-worked pages turn that number into actual sub waves so you never have to derive it on a sideline again." },
      { h2: "Sub in waves, not one at a time" },
      { p: "Pick your sub marks — say every 8 minutes in a 7v7 game — and change two or three players at once, decided in advance. Wave subbing means each stoppage is one glance at the sheet, kids know when their turn is coming so nobody droops on the bench, and no single player gets stranded on the field or the bench because you got busy coaching." },
      { h2: "Handle the goalkeeper on paper too" },
      { p: "Keeper is the position parents watch closest. Rotate it by half at the younger ages so more kids learn the position, and note it on the sheet — a keeper half counts as playing time, but track field minutes separately so your keeper isn't shortchanged on touches. At older competitive levels, a dedicated keeper is fine; just make the plan visible." },
      { h2: "Show the plan, kill the complaint" },
      { p: "Most playing-time drama comes from surprise, not the minutes themselves. When the rotation is planned and visible, parents see the fairness instead of auditing it from the sideline. If you run your team on My-Team Sports, your roster and schedule already live on your team site — post the rotation plan with the game and the question answers itself before it gets asked." },
    ],
    related: [
      { href: "/blog/soccer-lineup-formation-sheet", label: "Lineup & Formation Sheet", note: "Draw your shape for game day" },
      { href: "/blog/soccer-practice-plan-template", label: "Soccer Practice Plan", note: "Free 75-minute template" },
      { href: "/blog/soccer-positions-explained", label: "Soccer Positions Explained", note: "A parent-friendly guide" },
    ],
    faqs: [
      { q: "How often should you substitute in youth soccer?", a: "In waves at set clock marks — every 7 to 10 minutes works for most youth games. Planned wave subs keep every kid moving, keep minutes fair automatically, and are far easier to run than reacting to whoever looks tired." },
      { q: "What is a fair amount of playing time in youth soccer?", a: "At recreational ages, aim for equal: game minutes times players on the field, divided by roster size. A 50-minute 7v7 game with 10 players means about 35 minutes each. Many leagues also set a minimum, commonly half the game." },
      { q: "Should the goalkeeper rotate in youth soccer?", a: "At younger ages, yes — rotating keeper by half lets more kids learn the position and keeps any one player from missing field development. Note keeper time on your rotation sheet so their field minutes stay fair too." },
    ],
  },
  {
    slug: "volleyball-rotation-explained",
    title: "Volleyball Rotation Explained + Free Printable Rotation Sheet (PDF)",
    description:
      "Free printable volleyball rotation sheet (PDF) with all six rotations, plus volleyball rotation explained in plain English — which way you rotate, when, the six zones, and the overlap rule.",
    excerpt:
      "Which way, when, and why: the six zones, the overlap rule in plain words, and a printable sheet that keeps your lineup legal.",
    tag: "Volleyball",
    date: "2026-08-03",
    updated: "2026-12-24",
    readingTime: "6 min read",
    keywords: ["volleyball rotation explained", "volleyball rotations for beginners", "volleyball rotation sheet printable", "how does volleyball rotation work", "volleyball overlap rule"],
    body: [
      { p: "Nothing in youth sports confuses new coaches and parents faster than volleyball rotation. Six players, six zones, everyone sliding one spot at a mysterious moment, and a referee who somehow knows your lineup is illegal. Here is the whole system in plain English, plus a printable sheet with all six rotations drawn out." },
      { download: { href: "/downloads/volleyball-rotation-sheet.pdf", label: "Volleyball Rotation Sheet (printable PDF)", note: "All six rotations diagrammed, plus a serve-order lineup card. Free, no email required." } },
      { h2: "The two rules that run everything" },
      { p: "One: you rotate clockwise, one position, every time your team wins the serve back from the other team — called a side-out. Two: if your team keeps the serve, nobody moves; the same player keeps serving. That's it. Players do not rotate on every point, only when serve is regained." },
      { h2: "The six zones" },
      { table: { headers: ["Zone", "Where it is", "Who's usually there"], rows: [
        ["1", "Right back", "The server — every player serves from here as they rotate through"],
        ["2", "Right front", "Opposite or setter, strong blocking spot"],
        ["3", "Middle front", "Middle blocker, quick attacks"],
        ["4", "Left front", "Outside hitter, most sets go here"],
        ["5", "Left back", "Back-row defender"],
        ["6", "Middle back", "Deep defense, often the libero's home"],
      ] } },
      { p: "Rotation means moving 2 to 1, 1 to 6, 6 to 5, 5 to 4, 4 to 3, 3 to 2. The player who rotates into zone 1 becomes the new server. Write your serve order once and the whole match follows from it." },
      { h2: "The overlap rule, in plain words" },
      { p: "At the moment of serve, you must be in the right position relative to your neighbors — the zone 3 player can't be to the left of the zone 4 player, and a front-row player can't be behind their back-row neighbor. The instant the ball is served, everyone can go anywhere. Teach kids one cue: know who your neighbors are, stay on the correct side of them until the serve, then play volleyball." },
      { h2: "Keep it simple for beginners" },
      { p: "For a first-year team, skip specialized systems entirely: play where you stand, hit from wherever you rotate to, and just get the rotation order right. When your team is ready for a setter system, a 4-2 (setter always in the front row) is the gentlest step up. Save the 6-2 and 5-1 for when rotation itself is automatic. If you run your team on My-Team Sports, the live scoreboard covers volleyball — parents who can't make the gym follow the sets point by point from the team site." },
    ],
    related: [
      { href: "/blog/volleyball-practice-plan-template", label: "Volleyball Practice Plan", note: "Free 90-minute template" },
      { href: "/blog/live-scorekeeping-every-sport", label: "Live Scorekeeping", note: "Volleyball scores parents can follow live" },
      { href: "/blog/basketball-rotation-chart", label: "Basketball Rotation Chart", note: "Fair minutes for hoops season" },
    ],
    faqs: [
      { q: "Which way do you rotate in volleyball?", a: "Clockwise. When your team wins the serve back, every player moves one zone clockwise — the right-front player rotates to right back and becomes the new server." },
      { q: "When do you rotate in volleyball?", a: "Only when your team wins the serve back from the opponent (a side-out). If your team keeps winning points while serving, nobody rotates and the same player keeps serving." },
      { q: "What is the overlap rule in volleyball?", a: "At the moment of serve, each player must be positioned correctly relative to their adjacent teammates — front-row players in front of their back-row neighbors, and left-to-right order preserved. Once the ball is served, players may move anywhere." },
    ],
  },
  {
    slug: "volleyball-practice-plan-template",
    title: "Volleyball Practice Plan: 90-Minute Template (Printable)",
    description:
      "A free volleyball practice plan template for youth and middle school coaches — a printable 90-minute session built on max ball touches, small groups, and game-like reps.",
    excerpt:
      "Max touches, small groups, and a wave scrimmage finish — a 90-minute plan you can run every week of the fall season.",
    tag: "Volleyball",
    date: "2026-08-03",
    updated: "2026-08-03",
    readingTime: "5 min read",
    keywords: ["volleyball practice plan template", "youth volleyball practice plan", "middle school volleyball practice plan", "volleyball drills for beginners"],
    body: [
      { p: "A youth volleyball practice lives or dies on one number: touches per kid. Twelve players watching one ball cross a net is not practice — it's an audience. This free template scripts a 90-minute session where every drill happens in groups of two or three, so your gym is full of volleyballs instead of full of lines." },
      { download: { href: "/downloads/volleyball-practice-plan.pdf", label: "Volleyball Practice Plan (printable PDF)", note: "A 90-minute, max-touches session template. Free, no email required." } },
      { h2: "The 90-minute structure" },
      { table: { headers: ["Time", "Block", "Focus"], rows: [
        ["0:00-0:10", "Dynamic warm-up + ball handling", "Jog, shuffle, arm circles — then every pair a ball, pass to self, set to self"],
        ["0:10-0:25", "Pepper (pass-set-hit in pairs)", "The classic — max touches on all three contacts, coach circulates on form"],
        ["0:25-0:40", "Serving ladder", "Start close, earn your way back — every make moves you a step toward the end line"],
        ["0:40-0:55", "Theme of the week", "One idea only: serve receive shape, hitting approach footwork, or free-ball transition"],
        ["0:55-1:15", "Wave scrimmage 3v3 or 4v4", "Short court, winners stay — triple the touches of 6v6"],
        ["1:15-1:25", "Serve + receive under pressure", "Game score situations: serving team needs 2, receiving team needs 1"],
        ["1:25-1:30", "Team talk", "One takeaway + next-match reminder"],
      ] } },
      { h2: "Why small-sided beats 6v6 in practice" },
      { p: "In a 3v3 on a short court, every player passes, sets, or hits on nearly every rally. In a 6v6, a beginner can hide for ten minutes without touching the ball. Save full 6v6 for the last weeks before matches and for teaching rotation — build the actual skills in threes." },
      { h2: "Serve like it's the whole game (because it nearly is)" },
      { p: "At youth level, the team that serves in wins. The serving ladder gives beginners early success close to the net and a built-in progression, and the pressure block at the end of practice makes serves feel like match points instead of warm-ups. Track makes out of ten each week — kids love watching their own number climb." },
      { h2: "One theme, every week" },
      { p: "Pick a single teaching point per practice — call the ball every time, beat the ball to the spot, three contacts every rally — and repeat it through the theme block and the scrimmage. If you run your team on My-Team Sports, the AI practice planner will generate a fresh volleyball session around any theme in seconds, and your schedule, roster, and game-day alerts already live on your team site." },
    ],
    related: [
      { href: "/blog/volleyball-rotation-explained", label: "Volleyball Rotation Explained", note: "The six zones and the overlap rule, plain English" },
      { href: "/blog/basketball-practice-plan-template", label: "Basketball Practice Plan", note: "The same max-touches idea for hoops" },
      { href: "/blog/ai-assistant-coach-for-youth-teams", label: "AI Assistant Coach", note: "Practice plans generated in seconds" },
    ],
    faqs: [
      { q: "How long should a youth volleyball practice be?", a: "60 to 90 minutes. Ninety works well for middle school ages if the session keeps moving — for younger beginners, a fast 60 to 75 minutes beats a slow 90 every time." },
      { q: "What are the best volleyball drills for beginners?", a: "Pepper (pass-set-hit in pairs), serving ladders, and small-sided 3v3 games on a short court. All three maximize touches per player, which is the single biggest driver of improvement for beginners." },
      { q: "How do you keep kids from standing in lines at volleyball practice?", a: "Cap every group at three players and run drills in waves across the court. If you see a line of more than three kids, split the drill — two mediocre stations beat one perfect line." },
    ],
  },
  {
    slug: "soccer-lineup-formation-sheet",
    title: "Soccer Lineup & Formation Sheet (Free Printable)",
    description:
      "A free printable soccer lineup sheet with a pitch to draw your formation, starters and subs lists, plus ready-made youth formations for 7v7, 9v9, and 11v11.",
    excerpt:
      "A pitch to draw your shape, starters and subs on one page, and ready-made 7v7, 9v9, and 11v11 formations on page two.",
    tag: "Soccer",
    date: "2026-07-10",
    updated: "2026-07-10",
    readingTime: "5 min read",
    keywords: ["soccer lineup sheet", "soccer formation sheet printable", "youth soccer formations", "7v7 soccer formation"],
    body: [
      { p: "Game day goes smoother when the lineup is decided in your kitchen, not on the touchline. This free printable gives you a pitch to draw your formation, numbered rows for starters and substitutes, and a second page with the three most-used youth formations ready to copy." },
      { download: { href: "/downloads/soccer-lineup-formation-sheet.pdf", label: "Soccer Lineup & Formation Sheet (printable PDF)", note: "Page 1: blank pitch + starters and subs. Page 2: 7v7, 9v9, and 11v11 formations. Free, no email required." } },
      { h2: "The three formations every youth coach should know" },
      { table: { headers: ["Format", "Formation", "Why it works"], rows: [
        ["7v7 (U9–U10)", "2-3-1", "A solid base of two defenders, a midfield three that sees lots of ball, one striker to chase everything"],
        ["9v9 (U11–U12)", "3-2-3", "Three at the back for security, two central engines, and wide attackers who stretch the field"],
        ["11v11 (U13+)", "4-3-3", "The classic: a back four, a midfield triangle, and a front three that presses"],
      ] } },
      { h2: "How to pick a shape for your team" },
      { p: "Count your reliable defenders first. If you have two kids who genuinely love defending, the 2-3-1 works; if you have one, play three at the back so no single mistake becomes a goal. Attack-minded rosters can flip the emphasis, but at youth level a stable back line buys your whole team confidence." },
      { h2: "Teach 'home base,' not chains" },
      { p: "A formation tells each player where home is — where they return when their run is over. It should never stop a fullback from joining an attack or a striker from tracking back. Walk your shape on the field once, name each position's home, and then let them play. The diagram on your clipboard is a map, not a cage." },
      { h2: "Plan your subs on the same page" },
      { p: "The substitutes section includes space for a sub plan — who comes on, for whom, and when. Deciding it before kickoff is how every kid gets fair minutes without you doing math mid-match. If you run your team on My-Team Sports, the Coach's Playbook also draws formations digitally on a proper pitch, and players can study them from the team site during the week." },
    ],
    related: [
      { href: "/blog/soccer-game-plan-template", label: "Soccer Game Plan", note: "Shape, subs and set pieces" },
      { href: "/blog/soccer-practice-plan-template", label: "Soccer Practice Plan", note: "Free 75-minute template" },
      { href: "/blog/soccer-positions-explained", label: "Soccer Positions Explained", note: "A parent-friendly guide" },
      { href: "/blog/how-to-coach-youth-soccer", label: "How to Coach Youth Soccer", note: "A first-timer's guide" },
    ],
    faqs: [
      { q: "What is the best formation for 7v7 youth soccer?", a: "The 2-3-1 is the most common and most forgiving: two defenders, three midfielders, one striker. It keeps a solid base while putting most players in midfield, where they touch the ball constantly." },
      { q: "What formation should a 9v9 team play?", a: "The 3-2-3 is the popular choice — three defenders, two central midfielders, and three attackers. It is balanced, teaches wide play, and translates naturally to 11v11 shapes later." },
      { q: "Should young players stick to one position?", a: "No. Use the formation to organize the game, but rotate players through positions across the season. The ten-year-old fullback may be your future striker, and versatile players develop faster." },
    ],
  },
  {
    slug: "soccer-practice-plan-template",
    title: "Soccer Practice Plan: 75-Minute Template (Printable)",
    description:
      "A free soccer practice plan template for youth coaches — a printable 75-minute session built on ball mastery, small-sided games, and the no-laps, no-lines, no-lectures rule.",
    excerpt:
      "Balls out early, every kid dribbling in minute one, 3v3 instead of standing around — a 75-minute plan you can run every week.",
    tag: "Soccer",
    date: "2026-07-10",
    updated: "2026-07-10",
    readingTime: "5 min read",
    keywords: ["soccer practice plan", "youth soccer practice plan template", "soccer training session plan", "soccer practice drills"],
    body: [
      { p: "The best youth soccer practices follow a rule the pros' academies swear by: no laps, no lines, no lectures. Kids learn soccer with a ball at their feet, not waiting for a turn. This free template scripts a 75-minute session where the balls come out in minute one and never stop rolling." },
      { download: { href: "/downloads/soccer-practice-plan.pdf", label: "Soccer Practice Plan (printable PDF)", note: "A 75-minute, ball-rolling session. Free, no email required." } },
      { h2: "The 75-minute structure" },
      { table: { headers: ["Time", "Block", "Focus"], rows: [
        ["0:00–0:10", "Free play + warm-up", "Balls out as kids arrive — small games, then dynamic movement"],
        ["0:10–0:22", "Dribbling and 1v1 moves", "Every kid a ball: toe taps, cuts, one new move, then 1v1 to cones"],
        ["0:22–0:34", "Passing and receiving", "Pairs and triangles — firm passes, first touch out of the feet"],
        ["0:34–0:47", "Theme of the week", "One idea only: spacing, defending 1v1, or finishing"],
        ["0:47–1:07", "Small-sided games", "3v3 or 4v4 with two goals — maximum touches and decisions"],
        ["1:07–1:12", "Finishing game", "Shots on goal — every kid leaves having scored"],
        ["1:12–1:15", "Team talk", "One takeaway plus the next-game reminder"],
      ] } },
      { h2: "Start with free play, on purpose" },
      { p: "Kids arrive scattered over fifteen minutes. Instead of waiting, roll the balls out and let early arrivals play 2v2 to little goals. It doubles as a warm-up, it is the most soccer-like thing they will do all day, and practice effectively starts the moment the first kid shows up." },
      { h2: "Why small-sided games carry the session" },
      { p: "In a 3v3, each player gets ten times the touches of an 11v11 scrimmage — more dribbles, more passes, more decisions, more goals. It is also self-teaching: spacing problems are obvious when there are only six players. Save full-field play for game day; build players in small games." },
      { h2: "One theme per week" },
      { p: "Pick a single idea — spread out when we have the ball, pressure the ball when we lose it, finish low and hard — and thread it through the themed block and the small-sided games. A season of weekly themes beats a whiteboard of tactics kids cannot hold. If you run your team on My-Team Sports, the AI practice planner can generate a fresh themed session in seconds." },
    ],
    related: [
      { href: "/blog/soccer-lineup-formation-sheet", label: "Lineup & Formation Sheet", note: "Free printable with youth shapes" },
      { href: "/blog/soccer-drills-for-beginners", label: "Soccer Drills for Beginners", note: "Fun drills that teach" },
      { href: "/blog/how-to-coach-youth-soccer", label: "How to Coach Youth Soccer", note: "A first-timer's guide" },
    ],
    faqs: [
      { q: "How long should a youth soccer practice be?", a: "About 60 to 90 minutes depending on age — 75 minutes fits most youth teams. Younger kids do better with shorter, faster-moving sessions than with long ones." },
      { q: "What does 'no laps, no lines, no lectures' mean?", a: "It is the youth coaching rule that kids should never run without a ball, wait in long lines, or stand listening for extended stretches. Every minute with a ball rolling is a minute of actual soccer learning." },
      { q: "How many kids should be in a small-sided game?", a: "3v3 or 4v4 is the sweet spot for touches and decisions. If you have big numbers, run two or three games side by side rather than one big scrimmage." },
    ],
  },
  {
    slug: "soccer-positions-explained",
    title: "Soccer Positions Explained (Free Printable Cheat Sheet)",
    description:
      "Every soccer position explained in plain language — goalkeeper, defenders, midfielders, and forwards — with a free printable cheat sheet showing all eleven positions, their numbers, and the 7v7 and 9v9 versions.",
    excerpt:
      "What a fullback actually does, why the striker keeps standing up front, and where your kid fits — soccer's positions in plain English.",
    tag: "Soccer",
    date: "2026-07-10",
    updated: "2026-12-24",
    readingTime: "5 min read",
    keywords: ["soccer positions cheat sheet", "soccer positions printable", "soccer position numbers", "soccer positions explained", "youth soccer positions", "soccer positions for beginners", "what does a midfielder do"],
    body: [
      { p: "Watching your first youth soccer game, the positions can look like organized chaos — and sometimes it is just chaos. Here is what each position actually does, in plain language, plus a coach's guide to which kids tend to thrive where." },
      { download: {"href":"/downloads/soccer-positions-cheat-sheet.pdf","label":"Soccer Positions Cheat Sheet (printable PDF, 2 pages)","note":"Page 1: an 11v11 field with every position and its traditional number, a one-line job for each, and a box for a new player to write their own. Page 2: 7v7 and 9v9 positions for younger teams. Free, no email required."} },
      { h2: "Goalkeeper" },
      { p: "The only player who can use hands, and only inside the penalty area. Beyond shot-stopping, keepers organize the defense — they see the whole field and should be loud about it. Brave, focused kids do well here; at youth level, rotate the job so no one is 'stuck in goal' every week." },
      { h2: "Defenders" },
      { p: "Center backs are the wall in front of the goal: they win headers, block shots, and clear danger — calm, physical kids thrive here. Fullbacks defend the wide areas and, in the modern game, sprint forward to join attacks — they quietly run more than almost anyone. A defender's golden rule at youth level: no dribbling in front of your own goal; when in doubt, kick it out." },
      { h2: "Midfielders" },
      { p: "The engine room. Central midfielders connect defense and attack, touching the ball more than anyone — put your fittest, most involved players here. Wide midfielders or wingers hug the touchline, take on defenders, and deliver crosses. If a kid never stops running and always wants the ball, they are a midfielder." },
      { h2: "Forwards" },
      { p: "Strikers finish attacks: they hunt rebounds, run behind the defense, and shoot without hesitation. It is a role of confidence more than size — the kid who celebrates every goal like a World Cup final belongs up front. Modern forwards also start the defense, pressuring defenders the moment the ball is lost." },
      { h2: "The numbers, and why coaches use them" },
      { p: "Coaches often name a role by its traditional number rather than its position: the 6 is the holding midfielder, the 10 is the playmaker, the 9 is the striker. They are not shirt numbers. The cheat sheet shows all eleven on a field so a new player or parent can follow the conversation." },
      { table: {"headers":["No.","Position","The job in one line"],"rows":[["1","Goalkeeper","Stops shots, starts attacks, talks the most"],["2 / 3","Right and left back","Defend the wide areas and join the attack"],["4 / 5","Center backs","Win the ball in front of goal; one goes, one covers"],["6","Defensive midfielder","Screens the back line and plays the simple pass"],["8","Center midfielder","Box to box: helps defend, arrives to shoot"],["10","Attacking midfielder","Finds space and makes the last pass"],["7 / 11","Right and left wing","Take on the fullback, cross or cut inside"],["9","Striker","Scores, holds the ball up, presses first"]]} },
      { h2: "Where should your kid play?" },
      { p: "Wherever they will touch the ball a lot — which for young players usually means midfield. Position labels matter far less than development: rotate kids through several spots each season, keep goalkeeping duty shared at young ages, and let enthusiasm, not size, guide the assignment. The tall eight-year-old center back may be a winger by twelve." },
    ],
    related: [
      { href: "/blog/soccer-lineup-formation-sheet", label: "Lineup & Formation Sheet", note: "Free printable with youth shapes" },
      { href: "/blog/soccer-practice-plan-template", label: "Soccer Practice Plan", note: "Free 75-minute template" },
      { href: "/blog/soccer-drills-for-beginners", label: "Soccer Drills for Beginners", note: "Fun drills that teach" },
    ],
    faqs: [
      { q: "What do the numbers 6, 8 and 10 mean in soccer?", a: "They are traditional names for midfield roles. The 6 is the defensive midfielder who protects the back line, the 8 is the box-to-box central midfielder, and the 10 is the attacking midfielder who creates chances. They describe the job, not the number on the shirt." },
      { q: "What position should a beginner play in soccer?", a: "Midfield or fullback — spots with lots of touches and forgiving mistakes. Avoid making a nervous beginner the permanent goalkeeper or lone striker; both roles concentrate pressure." },
      { q: "What is the difference between a fullback and a center back?", a: "Center backs defend the middle in front of the goal; fullbacks defend the wide areas and often push forward to support attacks. Center backs need strength and calm, fullbacks need engines." },
      { q: "Why do youth teams rotate the goalkeeper?", a: "At young ages, keeping one kid in goal stunts their field development and can make goalkeeping feel like a punishment. Rotating spreads the experience and often reveals a kid who genuinely loves it." },
    ],
  },
  {
    slug: "how-to-coach-youth-soccer",
    title: "How to Coach Youth Soccer: A First-Timer's Guide",
    description:
      "New to coaching soccer? A step-by-step first-season guide — practice structure, formations by age, playing time, game-day management, and working with parents.",
    excerpt:
      "You do not need a coaching license — you need moving practices, a simple shape, and a fair sub plan. A first season that works.",
    tag: "Soccer",
    date: "2026-07-10",
    updated: "2026-07-10",
    readingTime: "6 min read",
    keywords: ["how to coach youth soccer", "coaching youth soccer", "first time soccer coach", "youth soccer coaching tips"],
    body: [
      { p: "Most youth soccer coaches are drafted at a parent meeting, not hired off a coaching ladder. The good news: a great first season does not require a license. It requires practices where kids constantly touch the ball, a simple game plan, and playing time handled before it becomes a problem. Here is the playbook." },
      { h2: "Build practices around touches" },
      { p: "The single best predictor of youth soccer development is touches on the ball. Run sessions on the no-laps, no-lines, no-lectures rule: every kid a ball for skills, small groups for passing, and 3v3 games instead of big scrimmages. A written plan like the 75-minute template keeps the session moving without you improvising." },
      { h2: "Keep tactics tiny" },
      { p: "For your first season, three ideas are enough: spread out when we have the ball, everyone defends when we lose it, and no dribbling in front of our own goal. Pick an age-appropriate formation — 2-3-1 for 7v7, 3-2-3 for 9v9 — teach every player where home is, and resist the urge to add more. Young teams lose to confusion far more often than to superior tactics." },
      { h2: "Handle playing time like a pro" },
      { p: "Decide your substitution plan before each game and write it on the lineup sheet. Most leagues require minimum minutes anyway, and a written rotation is the difference between a calm sideline and a season of hard feelings. Fair, planned, visible — that is the whole trick." },
      { h2: "Game day: coach less than you think" },
      { p: "Set the lineup, name the formation, give one focus point, and then let them play. Constant joystick-coaching from the touchline teaches kids to look at you instead of reading the game. Save your voice for encouragement and halftime — one adjustment, one thing they did well." },
      { h2: "Get parents on your side early" },
      { p: "A ten-minute preseason meeting prevents ninety percent of friction: your philosophy, the playing-time policy, the schedule, and how you will communicate. Then make the logistics automatic — a free team site on My-Team Sports pushes the schedule, RSVPs, and game updates to every family, which means the only thing left to discuss is soccer." },
      { h2: "Measure the season by who comes back" },
      { p: "Development is invisible week to week and unmistakable season to season. The real scoreboard for a first-year coach: how many kids sign up again next year. Fun practices, fair minutes, and a coach who knows every kid's name win that scoreboard every time." },
    ],
    related: [
      { href: "/blog/soccer-practice-plan-template", label: "Soccer Practice Plan", note: "Free 75-minute template" },
      { href: "/blog/soccer-lineup-formation-sheet", label: "Lineup & Formation Sheet", note: "Free printable with youth shapes" },
      { href: "/blog/soccer-positions-explained", label: "Soccer Positions Explained", note: "A parent-friendly guide" },
    ],
    faqs: [
      { q: "Do I need a license to coach youth soccer?", a: "Most recreational leagues require only a background check and basic safety training. Free intro courses — like U.S. Soccer's grassroots modules — are worth an evening, but organization and enthusiasm matter more than credentials." },
      { q: "What formation should a new coach use?", a: "The standard for your format: 2-3-1 in 7v7, 3-2-3 in 9v9, 4-3-3 in 11v11. Pick one, teach where home is, and change nothing until the kids are comfortable." },
      { q: "How do I manage playing time in soccer?", a: "Plan substitutions before the game on your lineup sheet and track them across the season. Planned rotations feel fair because they are — and the paper trail ends most disputes before they start." },
    ],
  },
  {
    slug: "soccer-drills-for-beginners",
    title: "Soccer Drills for Beginners (Fun & Effective)",
    description:
      "Easy, fun soccer drills for beginners and young kids — dribbling, passing, first touch, and shooting with simple setups and the coaching cue that makes each work.",
    excerpt:
      "Sharks and minnows, red light green light, gates passing — the drills young kids beg for that quietly build real skills.",
    tag: "Soccer",
    date: "2026-07-10",
    updated: "2026-07-10",
    readingTime: "5 min read",
    keywords: ["soccer drills for beginners", "youth soccer drills", "fun soccer drills for kids", "soccer dribbling drills"],
    body: [
      { p: "Beginner soccer drills work when they hide the learning inside a game. Every drill here needs nothing but balls and cones, keeps every kid moving, and comes with the one coaching cue that makes it stick." },
      { h2: "Dribbling drills" },
      { p: "Sharks and minnows: minnows dribble across a grid while one or two sharks (no ball) try to kick their balls out; lose your ball and you become a shark. The all-time champion of dribbling drills. Cue: little touches — the ball should never be more than one step away." },
      { p: "Red light, green light: dribbling version of the classic. Green means go, red means stop the ball dead with the sole of the foot, yellow means slow toe taps on the ball. Cue: stop the ball, then look up." },
      { h2: "Passing drills" },
      { p: "Gates passing: scatter pairs of cones as small gates around the grid; pairs score a point each time they complete a pass through any gate, then find a new gate. Two minutes, count your score, try to beat it. Cue: pass with the inside of the foot, ankle locked, and follow through at your target." },
      { h2: "First-touch drills" },
      { p: "Traffic control: each kid with a ball dribbles in the grid; on your call of a number, they must touch the ball that many times then pass to a teammate and take their ball instead. Constant receiving under light chaos. Cue: cushion the ball out of your feet — first touch should set up the second." },
      { h2: "Shooting drills" },
      { p: "Rapid-fire goals: two small goals, two lines of two or three kids max, coach serves balls and players finish first-time or off one touch, alternating goals. Everyone shoots every 30 seconds. Cue: low and hard beats high and pretty — laces through the middle of the ball." },
      { h2: "Turn drills into a full practice" },
      { p: "Open with sharks and minnows, run gates passing and traffic control as your middle blocks, finish with rapid-fire goals and a 3v3 game. That is a complete session — and the free soccer practice plan template lays the structure out ready to print." },
    ],
    related: [
      { href: "/blog/soccer-practice-plan-template", label: "Soccer Practice Plan", note: "Free 75-minute template" },
      { href: "/blog/how-to-coach-youth-soccer", label: "How to Coach Youth Soccer", note: "A first-timer's guide" },
      { href: "/blog/soccer-lineup-formation-sheet", label: "Lineup & Formation Sheet", note: "Free printable with youth shapes" },
    ],
    faqs: [
      { q: "What is the best soccer drill for 5 and 6 year olds?", a: "Sharks and minnows. It is a game they already know, every kid has a ball, and it teaches close control and shielding without a single instruction beyond the rules." },
      { q: "How do I teach passing to young kids?", a: "Use gates passing rather than static pairs. Moving to a new gate after each pass adds decision-making, and keeping score turns technique practice into a game kids attack." },
      { q: "Should beginners practice shooting with both feet?", a: "Yes — early. Alternate feet in shooting drills from the start. It feels clumsy for a couple of weeks and then becomes an advantage most players never develop." },
    ],
  },
  {
    slug: "basketball-rotation-chart",
    title: "Basketball Rotation & Substitution Chart (Free Printable PDF)",
    description:
      "A free printable basketball rotation and substitution chart that makes equal playing time simple — split each quarter into two segments, mark who subs in, and end minutes arguments.",
    excerpt:
      "Split each quarter in half, mark who plays each segment, and equal minutes becomes simple math instead of a halftime argument. Free printable.",
    tag: "Basketball",
    date: "2026-07-10",
    updated: "2026-12-24",
    readingTime: "5 min read",
    keywords: ["basketball rotation chart", "basketball substitution chart", "equal playing time basketball", "youth basketball playing time"],
    body: [
      { p: "Nothing generates more sideline tension in youth basketball than playing time. The fix is not a better memory — it is a rotation chart you fill out before the game. This free printable splits each quarter into two segments, so with ten players and eight segments, everyone plays four and the math defends itself." },
      { download: { href: "/downloads/basketball-rotation-chart.pdf", label: "Basketball Rotation Chart (printable PDF)", note: "Twelve player rows, eight game segments, a totals column. Free, no email required." } },
      { h2: "How it works" },
      { p: "Each quarter is split into a first half and a second half — roughly four minutes each in most youth leagues. Before the game, write in your roster and mark an X in the segments each player will play. The totals column on the right adds up each player's segments, so imbalances jump out before tip-off instead of after a parent counts minutes from the bleachers." },
      { h2: "The math for common roster sizes" },
      { table: { headers: ["Roster size", "Segments each", "How it splits"], rows: [
        ["8 players", "5 each", "40 player-segments across 8 segments of 5 on the floor"],
        ["10 players", "4 each", "Perfectly even — the easiest roster size to manage"],
        ["12 players", "3–4 each", "Eight players get 3, four get 4 — rotate who gets the extra each week"],
      ] } },
      { h2: "Sub at the segment breaks, not on the fly" },
      { p: "Plan your substitutions at the half-quarter marks and make them all at once. Mid-play tinkering is how coaches lose track of minutes, and it is also how the kid at the end of the bench gets forgotten. The chart turns substitutions from an in-game judgment call into a pre-game decision you already made calmly." },
      { h2: "When equal minutes is not the goal" },
      { p: "Older or more competitive teams often weight minutes by effort, practice attendance, or matchups — and that is fine. The chart still works: it just documents your plan. If a parent asks about playing time, you have the season's charts in hand, and the conversation becomes facts instead of feelings. If you run your team on My-Team Sports, you can also track minutes and stats over the season so the picture builds itself." },
    ],
    related: [
      { href: "/blog/basketball-practice-plan-template", label: "Basketball Practice Plan", note: "Free 75-minute template" },
      { href: "/blog/basketball-positions-explained", label: "Basketball Positions Explained", note: "The 1 through 5, in plain English" },
      { href: "/blog/how-to-coach-youth-basketball", label: "How to Coach Youth Basketball", note: "A first-timer's guide" },
    ],
    faqs: [
      { q: "How do you give equal playing time in basketball?", a: "Split each quarter into two segments and plan substitutions on paper before the game. With ten players and eight segments, everyone plays four segments — equal minutes by design, not by memory." },
      { q: "How long is each rotation segment?", a: "Half a quarter. In leagues with 8-minute quarters that is about 4 minutes — long enough for players to settle in, short enough that sitting never feels endless." },
      { q: "What if players arrive late or foul out?", a: "Pencil, not pen. Shift the remaining segments at the next break and use the totals column to keep the redistribution fair. The chart absorbs surprises better than memory does." },
    ],
  },
  {
    slug: "basketball-practice-plan-template",
    title: "Basketball Practice Plan Template (Free Printable PDF)",
    description:
      "A free basketball practice plan template for youth coaches — a printable 75-minute session with ball handling, stations, defense, small-sided games, and free throws.",
    excerpt:
      "Every kid has a ball, no line longer than three deep, and 3v3 instead of standing around — a 75-minute plan you can run every week.",
    tag: "Basketball",
    date: "2026-07-10",
    updated: "2026-12-24",
    readingTime: "5 min read",
    keywords: ["basketball practice plan", "youth basketball practice plan template", "basketball practice schedule", "basketball practice drills"],
    body: [
      { p: "A youth basketball practice lives or dies on one number: how many touches each kid gets. Twelve players watching one shooter is a wasted gym. This free template scripts a 75-minute practice where every player has a ball in the first minute and nobody stands in a line longer than three deep." },
      { download: { href: "/downloads/basketball-practice-plan.pdf", label: "Basketball Practice Plan (printable PDF)", note: "A 75-minute, station-based session. Free, no email required." } },
      { h2: "The 75-minute structure" },
      { table: { headers: ["Time", "Block", "Focus"], rows: [
        ["0:00–0:08", "Warm-up + ball handling", "Every kid has a ball: dribble tag, stationary handles, cone weave"],
        ["0:08–0:20", "Skill stations (rotate 3x)", "Layups with both hands, form shooting close to the rim, passing pairs"],
        ["0:20–0:32", "Defense block", "Stance, slides, close-outs — run it as a mirror-drill competition"],
        ["0:32–0:45", "Concept of the week", "One idea only: spacing, give-and-go, or help defense"],
        ["0:45–1:05", "Small-sided games", "3v3 half court — more touches and decisions than 5v5"],
        ["1:05–1:12", "Free throws under fatigue", "Two shots each, team counts makes together"],
        ["1:12–1:15", "Team talk", "One takeaway plus the next-game reminder"],
      ] } },
      { h2: "Why 3v3 beats 5v5 at practice" },
      { p: "Small-sided games are the highest-value block of the practice. In 3v3, every player touches the ball on nearly every possession, spacing is easy to see, and there is nowhere to hide. Save 5v5 for teaching game-specific situations; build skills in 3v3." },
      { h2: "Teach one concept per week" },
      { p: "Kids do not absorb three new ideas in one practice. Pick a single concept — spacing, the give-and-go, help defense — walk through it, rep it live in the small-sided games, and repeat it next week from a new angle. A season of one-a-week concepts builds a smarter team than a binder of plays." },
      { h2: "Make free throws matter" },
      { p: "Shooting free throws relaxed and fresh teaches almost nothing, because games never ask for that. Put the free-throw block right after the scrimmage, when legs are heavy, and have the team count makes out loud. If you run your team on My-Team Sports, the AI practice planner can also generate a fresh session in seconds when you want variety." },
    ],
    related: [
      { href: "/blog/basketball-rotation-chart", label: "Basketball Rotation Chart", note: "Equal minutes, printable" },
      { href: "/blog/basketball-drills-for-beginners", label: "Basketball Drills for Beginners", note: "Fun drills that teach" },
      { href: "/blog/how-to-coach-youth-basketball", label: "How to Coach Youth Basketball", note: "A first-timer's guide" },
    ],
    faqs: [
      { q: "How long should a youth basketball practice be?", a: "About 60 to 90 minutes depending on age. The 75-minute structure here fits most youth teams — long enough for stations, a concept, and games, short enough to keep full attention." },
      { q: "What should youth basketball practice focus on?", a: "Ball handling, layups with both hands, and defensive footwork — the skills every player uses every game. Concepts like spacing come one per week, and set plays can wait." },
      { q: "How many drills should one practice have?", a: "Five to seven short blocks beats two long ones. Change activities every 8 to 12 minutes and attention takes care of itself." },
    ],
  },
  {
    slug: "basketball-positions-explained",
    title: "Basketball Positions Explained: The 1 Through 5 Guide",
    description:
      "All five basketball positions explained in plain language — point guard through center, what each does, and youth coaching tips on where to play each kid.",
    excerpt:
      "What the numbers 1 through 5 actually mean, what each position does, and why young players should learn them all.",
    tag: "Basketball",
    date: "2026-07-10",
    updated: "2026-07-10",
    readingTime: "5 min read",
    keywords: ["basketball positions explained", "basketball positions 1-5", "youth basketball positions", "point guard shooting guard positions"],
    body: [
      { p: "When coaches call out \"the 2\" or \"our 4,\" they are using basketball's number system for positions. Here is what each number means, what the job actually is, and — for youth coaches — why you should hold the labels loosely." },
      { h2: "1 — Point guard" },
      { p: "The floor general. The point guard brings the ball up, starts the offense, and makes more decisions per game than anyone on the floor. Your best ball handler and calmest decision-maker plays here — not necessarily your best scorer." },
      { h2: "2 — Shooting guard" },
      { p: "Traditionally the best perimeter shooter, the 2 moves without the ball, spots up off screens, and is often a secondary ball handler. At youth level, this is a great spot for a confident scorer who is still developing point-guard handles." },
      { h2: "3 — Small forward" },
      { p: "The most versatile spot on the floor — the 3 attacks the rim, shoots from outside, defends multiple positions, and rebounds. Athletic all-arounders live here." },
      { h2: "4 — Power forward" },
      { p: "Historically a strong inside player who rebounds and scores near the basket. The modern 4 also steps out to shoot, but at youth level think of it simply: a physical player who embraces rebounding and interior defense." },
      { h2: "5 — Center" },
      { p: "Usually the tallest player: rim protection, rebounding, finishing close to the basket, and setting screens. Great youth centers are made by effort and positioning, not just height." },
      { h2: "Youth coaching: teach positions, not prisons" },
      { p: "At the youth level, position labels should describe today's lineup, not a kid's future. The eleven-year-old who is tallest now may be a guard in three years — and if they spent every practice camped in the paint, they will be behind. Rotate players through multiple spots in practice, and teach everyone to dribble, pass, and shoot. Use positions to organize the floor, not to limit development." },
    ],
    related: [
      { href: "/blog/basketball-rotation-chart", label: "Basketball Rotation Chart", note: "Equal minutes, printable" },
      { href: "/blog/basketball-practice-plan-template", label: "Basketball Practice Plan", note: "Free 75-minute template" },
      { href: "/blog/basketball-drills-for-beginners", label: "Basketball Drills for Beginners", note: "Fun drills that teach" },
    ],
    faqs: [
      { q: "What do the numbers 1-5 mean in basketball?", a: "They are shorthand for the five positions: 1 point guard, 2 shooting guard, 3 small forward, 4 power forward, 5 center. Coaches use numbers because they are faster to call than names." },
      { q: "What position should the tallest kid play?", a: "Often center today — but do not lock them in. Height rankings change fast in youth basketball, and every player needs guard skills eventually. Let the tall kid handle the ball in practice too." },
      { q: "What is the hardest position to learn?", a: "Point guard. It combines ball handling under pressure with constant decision-making. Give young point guards simple rules — push the ball, get us into the offense, take care of it — rather than a long list of reads." },
    ],
  },
  {
    slug: "how-to-coach-youth-basketball",
    title: "How to Coach Youth Basketball: A First-Timer's Guide",
    description:
      "New to coaching basketball? A step-by-step first-season guide — practice structure, skills to teach by age, playing time, defense rules, and managing parents.",
    excerpt:
      "Keep practices moving, teach skills over plays, and handle playing time before it handles you — a first season guide that works.",
    tag: "Basketball",
    date: "2026-07-10",
    updated: "2026-07-10",
    readingTime: "6 min read",
    keywords: ["how to coach youth basketball", "coaching youth basketball", "first time basketball coach", "youth basketball coaching tips"],
    body: [
      { p: "Saying yes to coaching a youth basketball team is easy. Standing in a gym with twelve kids, one ball rack, and sixty minutes is where it gets real. Here is a first-season playbook that keeps kids improving, parents calm, and you sane." },
      { h2: "Win the practice, not the scrimmage" },
      { p: "Your job is maximizing touches. Structure practice in short stations so every kid is dribbling, passing, or shooting most of the time — a written plan like the 75-minute template keeps you honest. If you ever see six kids in a line, split the drill." },
      { h2: "Teach skills by age, not by playbook" },
      { p: "Through about age ten, almost everything is dribbling, passing, layups, and defensive footwork. From eleven to thirteen, layer in spacing, the give-and-go, screening, and help defense. Set plays earn minutes only after kids can execute the basics at game speed — a team that can dribble, pass, and space the floor beats a team with a playbook it cannot run." },
      { h2: "Keep defense simple and legal" },
      { p: "Many youth leagues restrict zones and pressing — read your rulebook first. Man-to-man is the best teacher anyway: it builds footwork, accountability, and basketball IQ. Teach stance, slides, and staying between your player and the basket before anything schematic." },
      { h2: "Decide playing time before the game" },
      { p: "Playing time is the number one source of youth basketball friction. Decide your policy, say it at the parent meeting, and plan substitutions on a rotation chart before each game. A written plan turns the hardest conversation in youth sports into a piece of paper you both look at." },
      { h2: "Run a parent meeting before the season" },
      { p: "Ten minutes before the first practice: your philosophy, the playing-time policy, the schedule, and how you will communicate. Most conflicts come from surprises, not disagreements. A team app that pushes the schedule and game updates automatically — like the free team sites on My-Team Sports — removes most surprises before they happen." },
      { h2: "Make it fun enough to come back" },
      { p: "The season goal for most youth teams is not a banner — it is twelve kids who want to play again next year. End practices with a competition they beg for, celebrate hustle plays as loudly as buckets, and keep your voice one they want to hear." },
    ],
    related: [
      { href: "/blog/basketball-practice-plan-template", label: "Basketball Practice Plan", note: "Free 75-minute template" },
      { href: "/blog/basketball-rotation-chart", label: "Basketball Rotation Chart", note: "Equal minutes, printable" },
      { href: "/blog/basketball-positions-explained", label: "Basketball Positions Explained", note: "The 1 through 5, in plain English" },
    ],
    faqs: [
      { q: "Do I need to have played basketball to coach youth basketball?", a: "No. Organization beats experience at this level. A coach with a written practice plan, a fair rotation chart, and patience out-coaches a former player who wings it." },
      { q: "What defense should a youth team play?", a: "Man-to-man. It develops every defensive skill and is required by many youth leagues anyway. Save zones for older, more experienced teams." },
      { q: "How do I handle a parent upset about playing time?", a: "Set the policy at a preseason meeting, plan minutes on a rotation chart, and keep the charts. When the conversation comes, you will have a season of documented, planned rotations — facts calm what feelings inflame." },
    ],
  },
  {
    slug: "basketball-drills-for-beginners",
    title: "Basketball Drills for Beginners (Fun & Effective)",
    description:
      "Easy, fun basketball drills for beginners and young kids — ball handling, layups, passing, and defense with simple setups and the coaching cue that makes each work.",
    excerpt:
      "Dribble tag, red-light-green-light, form shooting from a knee — drills young kids love that quietly build real skills.",
    tag: "Basketball",
    date: "2026-07-10",
    updated: "2026-07-10",
    readingTime: "5 min read",
    keywords: ["basketball drills for beginners", "youth basketball drills", "fun basketball drills for kids", "basketball dribbling drills"],
    body: [
      { p: "Young players do not need complicated drills — they need hundreds of touches wrapped in games they enjoy. These are the beginner basketball drills that earn their practice time, each with the one coaching cue that makes it work." },
      { h2: "Ball-handling drills" },
      { p: "Dribble tag: everyone dribbles inside a marked area while trying to tag other players — get tagged or lose your dribble and you do three crossovers to re-enter. Cue: eyes up, feel the ball instead of watching it." },
      { p: "Red light, green light: the classic, but dribbling. Green means dribble forward, red means stop and protect the ball, yellow means crossovers in place. Cue: low dribble on the stop — knee height keeps the ball safe." },
      { h2: "Shooting drills" },
      { p: "Form shooting from a knee: each player takes soft one-hand shots from close range, starting from one knee to isolate the arm. Cue: finish with fingers in the rim — hold the follow-through until the ball lands." },
      { p: "Around-the-rim layups: lines of two or three max, alternating right-hand and left-hand layups from each side. Cue: outside hand, inside knee — right hand and right knee up on the right side, then mirror it." },
      { h2: "Passing drills" },
      { p: "Partner passing ladder: pairs complete ten chest passes, ten bounce passes, and ten one-handed push passes, stepping back after each set. Cue: thumbs down on the follow-through for chest passes; the target is always the partner's hands." },
      { h2: "Defense drills" },
      { p: "Mirror slides: pairs face each other in a channel; one slides side to side, the other mirrors. Whistle swaps the leader. Cue: no crossed feet — push off the trailing leg and stay in the stance." },
      { h2: "Build them into a practice" },
      { p: "String these together — ball handling to open, stations of shooting and passing, mirror slides for defense, then a 3v3 game — and you have a full session. The free basketball practice plan template lays that structure out ready to print." },
    ],
    related: [
      { href: "/blog/basketball-practice-plan-template", label: "Basketball Practice Plan", note: "Free 75-minute template" },
      { href: "/blog/how-to-coach-youth-basketball", label: "How to Coach Youth Basketball", note: "A first-timer's guide" },
      { href: "/blog/basketball-rotation-chart", label: "Basketball Rotation Chart", note: "Equal minutes, printable" },
    ],
    faqs: [
      { q: "What is the best basketball drill for beginners?", a: "Dribble tag. It delivers hundreds of ball touches with eyes up, teaches ball protection under pressure, and kids ask to play it — which means maximum reps with zero nagging." },
      { q: "How do I teach a child to shoot with proper form?", a: "Start close to the rim with one-hand form shooting, even from one knee. Build the habit of a high follow-through before adding distance — range comes from legs later; form comes first." },
      { q: "Should beginners practice left-handed layups?", a: "Yes, from day one. Alternating hands feels awkward for a week and then becomes normal. Players who wait until they are older fight the habit for years." },
    ],
  },
  {
    slug: "flag-football-play-sheet-template",
    title: "Flag Football Play Sheet Template (Free Printable PDF)",
    description:
      "A free printable flag football play sheet with 8 play-diagram boxes plus cut-out wristband play cards sized for a QB wristband. Works for 5v5 and 7v7.",
    excerpt:
      "Draw your 8 plays, then cut out wristband cards your QB reads on the field. Free printable for 5v5 and 7v7 flag.",
    tag: "Flag Football",
    date: "2026-07-10",
    updated: "2026-12-31",
    readingTime: "5 min read",
    keywords: ["flag football play sheet template", "flag football wristband template", "flag football plays printable", "flag football play card"],
    body: [
      { p: "Nothing slows a flag football game down like a huddle where nobody remembers the play. The fix is a system the pros use in miniature: a play sheet where you draw your plays once, and wristband cards your quarterback reads on the field. Call \"twelve,\" the QB looks at slot 12, and the play runs. This free printable gives you both pieces." },
      { download: { href: "/downloads/flag-football-play-sheet.pdf", label: "Flag Football Play Sheet + Wristband Cards (printable PDF)", note: "Page 1: eight play-diagram boxes. Page 2: cut-out wristband inserts. Free, no email required." } },
      { h2: "How the two pages work together" },
      { p: "Page one has eight play boxes, each with a mini field, a marked line of scrimmage, and space for a play name and snap count. Draw your plays there — that sheet stays on your clipboard. Page two has wristband inserts sized to a standard youth QB wristband window, about 3.5 by 2.25 inches. Number the wristband slots to match your play sheet, cut along the dashed lines, and slide a card into your quarterback's wristband sleeve." },
      { h2: "Eight plays is plenty" },
      { p: "At the youth level, eight well-practiced plays beat twenty sloppy ones. A balanced starter set: two quick passes (a slant and an out), two medium routes (a corner and a crossing route), two runs or sweeps if your league allows them, one screen, and one deep shot for when you need it. Run every play from the same formation so the defense can't guess what's coming by how you line up." },
      { h2: "Coaching with the wristband" },
      { ul: [
        "Print a card for every QB and coach, so a substitution never means losing the play calls.",
        "Call plays by number only — it is faster and the other team learns nothing.",
        "Re-number the cards every few games if you play the same teams repeatedly.",
        "Keep a spare printed sheet in your bag; wristbands walk off with kids' gear constantly.",
      ] },
      { h2: "Or draw them digitally" },
      { p: "If you would rather skip the pencil, the Coach's Playbook in My-Team Sports gives you a digital field for flag football — drop your five or seven players, draw the routes and save the play to your team. It prints a numbered play sheet and wristband cards sized for a QB wristband, with the numbers already matched. Players can even study the plays from the team site during the week." },
    ],
    related: [
      { href: "/blog/flag-football-practice-plan-template", label: "Flag Football Practice Plan", note: "Free 60-minute template" },
      { href: "/blog/flag-football-positions-explained", label: "Flag Football Positions", note: "5v5 and 7v7, explained" },
      { href: "/blog/flag-football-drills-for-beginners", label: "Flag Football Drills", note: "Fun drills for new players" },
    ],
    faqs: [
      { q: "What size is a QB wristband play card?", a: "Most youth quarterback wristbands have a window around 3.5 by 2.25 inches. The cards in this template are sized to fit that window — print, fill in, and cut along the dashed lines." },
      { q: "How many plays should a flag football team have?", a: "Around six to eight for most youth teams. Enough variety to attack short, medium, and deep, but few enough that every player knows their route on every call." },
      { q: "Does this work for 5v5 and 7v7?", a: "Yes. The play boxes are blank fields with a marked line of scrimmage, so you draw whatever formation your league uses — five players, seven, or anything else." },
    ],
  },
  {
    slug: "flag-football-practice-plan-template",
    title: "Flag Football Practice Plan: 60-Minute Template (Printable)",
    description:
      "A free flag football practice plan template — a printable PDF with a 60-minute structure built around flag pulling, catching, routes, and a play-calling scrimmage.",
    excerpt:
      "One hour, no standing in line: flag pulling, catching, routes, and a scrimmage where you call plays off the wristband. Free printable.",
    tag: "Flag Football",
    date: "2026-07-10",
    updated: "2026-07-10",
    readingTime: "5 min read",
    keywords: ["flag football practice plan", "youth flag football practice", "flag football practice template", "flag football drills practice"],
    body: [
      { p: "Flag football practices are shorter than tackle — usually an hour — and the sport lives on speed, catching, and flag pulling rather than contact. That changes what a good practice looks like: more touches, more games, zero standing around. This free template scripts a 60-minute session you can run every week." },
      { download: { href: "/downloads/flag-football-practice-plan.pdf", label: "Flag Football Practice Plan (printable PDF)", note: "A 60-minute, time-boxed session. Free, no email required." } },
      { h2: "The 60-minute structure" },
      { table: { headers: ["Time", "Block", "Focus"], rows: [
        ["0:00–0:08", "Dynamic warm-up", "Tag games double as warm-up — chasing is the sport"],
        ["0:08–0:18", "Flag-pulling circuit", "Partner pulls, mirror drill, open-field pulls — the number one flag skill"],
        ["0:18–0:30", "Throwing and catching", "Partner catch, then routes on air: slant, out, go"],
        ["0:30–0:40", "Routes and handoffs", "Run three or four routes against air, then add a shadow defender"],
        ["0:40–0:55", "Scrimmage with play calls", "Call plays from the wristband — live reps, everyone rotates"],
        ["0:55–1:00", "Team talk", "One takeaway, next-game reminder, team cheer"],
      ] } },
      { h2: "Why flag pulling comes before everything" },
      { p: "Most youth flag games are decided by missed flag pulls, not by offense. Ten focused minutes every practice — partner pulls, a mirror drill, then live open-field pulls — turns your defense from a chase scene into actual stops. Teach players to break down, square up, and grab cloth, not air." },
      { h2: "Make every drill a game" },
      { p: "Flag football kids are usually younger, and their attention follows fun. Turn drills into competitions: which pair completes ten catches first, who can pull the most flags in thirty seconds, which group scores on three straight route reps. Same skills, twice the effort." },
      { h2: "Finish with real play calls" },
      { p: "The scrimmage block is where your play sheet earns its keep. Call plays by number off the wristband cards, rotate every player through every position — including quarterback — and keep score so it matters. If you run your team on My-Team Sports, the AI practice planner can also generate a fresh flag session in seconds when you want to mix it up." },
    ],
    related: [
      { href: "/blog/flag-football-play-sheet-template", label: "Play Sheet & Wristband Template", note: "Draw plays, cut out QB cards" },
      { href: "/blog/flag-football-drills-for-beginners", label: "Flag Football Drills", note: "Fun drills for new players" },
      { href: "/blog/how-to-coach-youth-flag-football", label: "How to Coach Flag Football", note: "A first-timer's guide" },
    ],
    faqs: [
      { q: "How long should a flag football practice be?", a: "About 60 minutes for most youth ages. Flag rosters are small and the game is fast, so a crisp hour with everyone moving beats a long practice with lines." },
      { q: "What should I practice most in flag football?", a: "Flag pulling on defense and catching on offense. Those two skills decide most youth flag games — schemes matter far less than clean pulls and caught balls." },
      { q: "Should every kid play quarterback?", a: "Early in the season, yes — rotate everyone through QB in practice. You will find surprising arms, and every player learns how the play call works from the inside." },
    ],
  },
  {
    slug: "flag-football-positions-explained",
    title: "Flag Football Positions Explained (5v5 and 7v7)",
    description:
      "Every flag football position for 5v5 and 7v7 explained in plain language — offense, defense, and youth coaching tips on where to play each kid.",
    excerpt:
      "QB, center, rushers, and everyone in between — what each position does in 5v5 and 7v7 flag, and which kids fit where.",
    tag: "Flag Football",
    date: "2026-07-10",
    updated: "2026-07-10",
    readingTime: "5 min read",
    keywords: ["flag football positions", "5v5 flag football positions", "7v7 flag football positions", "youth flag football positions"],
    body: [
      { p: "Flag football strips the game down: no linemen crashing into each other, no special teams — just a handful of players who all touch the ball. But positions still matter, and where you put each kid changes everything. Here is what every spot does in the two most common formats, 5v5 and 7v7." },
      { h2: "5v5 offense" },
      { p: "The quarterback (QB) takes the snap and either throws or hands off — in most 5v5 leagues the QB cannot run past the line of scrimmage, so this spot needs your best decision-maker and thrower. The center (C) snaps the ball and immediately releases into a route, usually short over the middle. The remaining three are receivers (WR) — one or two wide, sometimes one in the backfield as a running back (RB) who takes handoffs and swing passes. Because everyone is eligible, every player runs routes on every play." },
      { h2: "5v5 defense" },
      { p: "Most 5v5 defenses play a 2-deep or 3-under zone. Two or three defenders cover short zones, one or two play deep safety, and — in leagues that allow it — one defender can rush the QB after starting seven yards off the line. The rusher's job is pressure, not violence: force a quick throw. Everyone else's job is the same: stay in your zone, watch the QB's eyes, and pull flags cleanly." },
      { h2: "7v7 additions" },
      { p: "With seven players you add a second true receiver or tight-end-style player on offense and gain real formation variety — trips, twins, and motion. On defense you typically run three deep and three or four underneath, plus an optional rusher. The reads are the same as 5v5; there are simply more bodies, so route spacing and zone discipline matter more." },
      { h2: "Where to put each kid" },
      { p: "Your calmest, most accurate thrower plays quarterback — arm strength matters less than decisions at this level. Reliable hands go to center, since that short middle route is the bail-out on every broken play. Your fastest players start at receiver and deep safety. Fearless, quick kids make great rushers. And rotate everyone early in the season: flag is the format where a kid discovers a position nobody predicted." },
    ],
    related: [
      { href: "/blog/flag-football-play-sheet-template", label: "Play Sheet & Wristband Template", note: "Draw plays, cut out QB cards" },
      { href: "/blog/flag-football-practice-plan-template", label: "Flag Football Practice Plan", note: "Free 60-minute template" },
      { href: "/blog/football-positions-explained", label: "Tackle Football Positions", note: "The full 11-on-11 version" },
    ],
    faqs: [
      { q: "What are the positions in 5v5 flag football?", a: "Offense: a quarterback, a center who snaps and runs routes, and three receivers (one often plays as a running back). Defense: zone defenders and safeties, plus an optional rusher in leagues that allow one." },
      { q: "Can the quarterback run in flag football?", a: "In most 5v5 leagues, no — the QB cannot cross the line of scrimmage on a run, though they can scramble behind it. Some 7v7 and local leagues differ, so check your rulebook." },
      { q: "What is the most important position in youth flag football?", a: "Quarterback touches the ball every play, but the center is quietly critical — a clean snap and a reliable short route bail out more broken plays than anything else." },
    ],
  },
  {
    slug: "how-to-coach-youth-flag-football",
    title: "How to Coach Youth Flag Football: A First-Timer's Guide",
    description:
      "New to coaching flag football? A step-by-step first-season guide — rules, practice structure, play calling, positions, and keeping five-year-olds to twelve-year-olds engaged.",
    excerpt:
      "No contact, small rosters, fast games — flag is the friendliest coaching gig in youth sports. Here is how to run a great first season.",
    tag: "Flag Football",
    date: "2026-07-10",
    updated: "2026-07-10",
    readingTime: "6 min read",
    keywords: ["how to coach flag football", "coaching youth flag football", "first time flag football coach", "flag football coaching tips"],
    body: [
      { p: "Flag football is the fastest-growing youth sport in the country for a reason: no contact, small rosters, short practices, and every kid touches the ball. It is also the friendliest first coaching job in sports. Here is how to run a first season that has your team begging to come back." },
      { h2: "Learn your league's rules first" },
      { p: "Flag rules vary more than any other youth sport: 5v5 or 7v7, whether a rusher is allowed, whether the QB can run, no-run zones near the goal line, and how flag guarding is called. Read your league's rulebook before your first practice — half of new-coach frustration is coaching a rule the league does not use." },
      { h2: "Build practice around the two skills that decide games" },
      { p: "Youth flag games are won by catching the ball on offense and pulling flags on defense. Fancy plays lose to a team that simply completes passes and makes clean pulls. Give both skills dedicated time every single practice — a flag-pulling circuit and a catching block — before you touch scheme." },
      { h2: "Install a small set of plays with a wristband system" },
      { p: "Six to eight plays from one formation is plenty. Draw them on a play sheet, number them, and put wristband cards on your quarterback so play calls take five seconds instead of a full huddle debate. Kids execute what they can remember." },
      { h2: "Rotate everyone through everything" },
      { p: "Flag is the format for discovering players. Rotate every kid through quarterback, center, receiver, and rusher in practice, and spread game snaps fairly — small rosters make playing time visible, and parents notice. A fair rotation now also builds the versatile players who dominate later." },
      { h2: "Keep the energy up" },
      { p: "Most flag players are between five and twelve years old. Attention spans are short, so practices should feel like recess with structure: tag games as warm-ups, drills as competitions, and a scrimmage every week. If practice is fun, effort and skills follow." },
      { h2: "Get the season logistics off your plate" },
      { p: "Schedules, RSVPs, last-minute field changes, and team photos eat volunteer coaches alive. A free team site on My-Team Sports handles the schedule, roster, live scores, and parent notifications — and the Coach's Playbook draws flag plays on a proper field, so your whole system lives in one place." },
    ],
    related: [
      { href: "/blog/flag-football-practice-plan-template", label: "Flag Football Practice Plan", note: "Free 60-minute template" },
      { href: "/blog/flag-football-play-sheet-template", label: "Play Sheet & Wristband Template", note: "Draw plays, cut out QB cards" },
      { href: "/blog/flag-football-positions-explained", label: "Flag Football Positions", note: "5v5 and 7v7, explained" },
    ],
    faqs: [
      { q: "Do I need football experience to coach flag?", a: "No. Flag football is the most beginner-friendly coaching job in youth sports — no contact to manage, small rosters, and simple schemes. Learn your league's rules, bring a practice plan, and you are ahead of most first-year coaches." },
      { q: "What ages play flag football?", a: "Most youth leagues run from about age five through twelve or fourteen, and many high schools now field girls' flag football as a varsity sport. Check your local league for exact divisions." },
      { q: "How do I keep young kids focused at practice?", a: "Make everything a game. Tag for warm-ups, catching competitions, flag-pull contests, and a weekly scrimmage. Short blocks — eight to twelve minutes each — keep energy high for an hour." },
    ],
  },
  {
    slug: "flag-football-drills-for-beginners",
    title: "Flag Football Drills for Beginners (Fun & Simple)",
    description:
      "Easy, fun flag football drills for beginners and young kids — flag pulling, catching, and route running with simple setups and coaching cues.",
    excerpt:
      "Sharks and minnows, mirror pulls, route trees made simple — drills that teach the game while feeling like recess.",
    tag: "Flag Football",
    date: "2026-07-10",
    updated: "2026-07-10",
    readingTime: "5 min read",
    keywords: ["flag football drills for beginners", "youth flag football drills", "flag pulling drills", "fun flag football drills for kids"],
    body: [
      { p: "The best beginner flag football drills do not look like drills — they look like games that happen to teach flag pulling, catching, and routes. Here are the ones that earn their practice time, with the coaching cue that makes each one work." },
      { h2: "Flag-pulling drills" },
      { p: "Sharks and minnows: every minnow wears flags and runs across a marked zone; sharks pull flags, and pulled minnows become sharks. It is the single best flag-pulling drill ever invented, and kids will play it until dark. Cue: break down before you reach for the flag — feet stop chopping, knees bend, then grab cloth." },
      { p: "Mirror drill: two players face off in a five-yard channel; the runner shuffles side to side, the defender mirrors, and on the whistle the runner attacks — one pull attempt. Cue: watch the belt, not the eyes. Hips do not lie." },
      { h2: "Catching drills" },
      { p: "Rapid-fire catch: pairs stand ten feet apart and complete as many catches as they can in sixty seconds; drop and the count resets. Cue: thumbs together for high balls, pinkies together for low balls, and eyes follow the ball all the way in." },
      { p: "Tennis-ball tracking: for younger kids, swap in a tennis ball for ten throws. It shrinks the target, so the real football suddenly feels easy. Cue: catch with hands, not chest." },
      { h2: "Route-running drills" },
      { p: "Route tree lite: teach three routes only — the slant, the out, and the go. Set two cones, walk the route once, run it against air, then add a shadow defender. Cue: sell the fake with your shoulders, then cut hard off one foot. Once players run all three cleanly, combine them into plays on your play sheet." },
      { h2: "Turn drills into your practice plan" },
      { p: "String these together — warm-up tag, ten minutes of pulling, ten of catching, routes, then a scrimmage with play calls — and you have a complete session. The free flag football practice plan template lays that structure out ready to print." },
    ],
    related: [
      { href: "/blog/flag-football-practice-plan-template", label: "Flag Football Practice Plan", note: "Free 60-minute template" },
      { href: "/blog/flag-football-play-sheet-template", label: "Play Sheet & Wristband Template", note: "Draw plays, cut out QB cards" },
      { href: "/blog/how-to-coach-youth-flag-football", label: "How to Coach Flag Football", note: "A first-timer's guide" },
    ],
    faqs: [
      { q: "What is the best flag football drill for beginners?", a: "Sharks and minnows. It teaches flag pulling — the most important defensive skill — inside a game young kids genuinely love, so you get maximum reps with zero complaints." },
      { q: "How do I teach young kids to catch a football?", a: "Start close with soft throws, cue thumbs-together for high balls and pinkies-together for low ones, and use a tennis ball occasionally to sharpen tracking. Volume beats technique lectures at this age." },
      { q: "How many routes should beginners learn?", a: "Three: the slant, the out, and the go. They cover short, medium, and deep, and nearly every youth flag play is built from them." },
    ],
  },
  {
    slug: "football-practice-plan-template",
    title: "Football Practice Plan Template: A 90-Minute Youth Practice (Free Printable)",
    description:
      "A free football practice plan template for youth coaches — a printable PDF plus a proven 90-minute structure with warm-up, tackling, unit work, and team install.",
    excerpt:
      "Grab the free printable and a proven 90-minute structure — warm-up, tackling, unit work, and team install — that keeps twenty-plus kids moving.",
    tag: "Coaching",
    date: "2026-07-10",
    updated: "2026-07-10",
    readingTime: "6 min read",
    keywords: ["football practice plan template", "youth football practice plan", "football practice schedule", "youth football drills"],
    body: [
      { p: "A good football practice is not about doing more — it is about a plan that keeps twenty-plus kids moving, teaches contact safely, and gets your plays installed before Saturday. This free template breaks a 90-minute session into time-boxed blocks you can print, hand to your assistants, and run without standing around wondering what is next." },
      { download: { href: "/downloads/football-practice-plan.pdf", label: "Football Practice Plan Template (printable PDF)", note: "Free. No email required. Print it or edit it for your team." } },
      { h2: "What is in the plan" },
      { p: "The template scripts a full session from warm-up to team talk. Here is the structure it follows for a typical youth team:" },
      { table: { headers: ["Time", "Block", "Focus"], rows: [
        ["0:00–0:10", "Dynamic warm-up", "Form running and movement prep — no static stretching before contact"],
        ["0:10–0:25", "Individual / position", "Stances, starts, and footwork, split by position group"],
        ["0:25–0:35", "Tackling circuit", "Heads-up shoulder tackling: fit, drive, wrap — bags before live"],
        ["0:35–0:55", "Unit work", "OL vs DL run fits; QB, RB, and WR routes and handoffs; DB backpedal"],
        ["0:55–1:15", "Team offense", "Walk-through, then live reps of four to six installed plays"],
        ["1:15–1:25", "Team defense / ST", "Alignment, gap responsibility, one special-teams look"],
        ["1:25–1:30", "Team talk", "One coaching takeaway plus the next-game reminder"],
      ] } },
      { h2: "Adjust the plan to your point in the season" },
      { p: "Early season, spend more of your unit and team blocks installing your base offense and teaching fits — keep the playbook small and get it clean. Midseason, shift that time to situational reps: third-and-short, goal line, and two-minute. Late season and playoffs, trim installation almost entirely and polish the handful of plays you run best plus special teams, which decides more youth games than people expect." },
      { h2: "How to run it well" },
      { ul: [
        "Keep everyone moving — small groups and stations so nobody waits in line more than a minute.",
        "Script your reps before you arrive. This sheet is your script.",
        "Teach tackling every practice, always starting on bags or fit-and-freeze before any live contact.",
        "End on a high note with something competitive, then one clear takeaway.",
      ] },
      { h2: "Safety first" },
      { p: "Youth football is safe when contact is taught properly. Use a heads-up, shoulder-tackling progression, enforce water breaks roughly every 20 minutes, and check helmet and pad fit before every contact period. If you run your team on My-Team Sports, the AI practice planner can turn a quick note like ninety minutes to fix tackling and tempo into a fresh station-by-station plan in seconds." },
    ],
    related: [
      { href: "/blog/football-positions-explained", label: "Football Positions Explained", note: "Every position, plain English" },
      { href: "/blog/football-depth-chart-template", label: "Football Depth Chart Template", note: "Offense, defense, special teams" },
      { href: "/blog/how-to-coach-youth-football", label: "How to Coach Youth Football", note: "A first-timer's guide" },
    ],
    faqs: [
      { q: "How long should a youth football practice be?", a: "For most youth ages, 90 minutes is the sweet spot — long enough to warm up, teach tackling, work units, and run team offense without losing focus or risking heat fatigue. Younger or early-season teams can run 75 minutes." },
      { q: "How many plays should I install for a youth team?", a: "Fewer than you think. A handful of running plays and two or three pass plays, executed cleanly from a base formation, beats a thick playbook run sloppily. Add plays only once the current ones are automatic." },
      { q: "How do I keep every player involved during practice?", a: "Run position groups and stations with small numbers instead of whole-team lines. Posting the plan ahead of time in the free My-Team Sports app lets your assistants run their station without extra explaining." },
      { q: "When can we start live tackling?", a: "Start every tackling teach on bags and with fit-and-freeze reps to groove technique, then progress to controlled live work once players show safe, heads-up form. Never open a practice cold with full live tackling." },
    ],
  },
  {
    slug: "football-positions-explained",
    title: "Football Positions Explained: Offense, Defense & Special Teams",
    description:
      "Every football position on offense, defense, and special teams explained in plain language — plus youth coaching tips on which players to put where.",
    excerpt:
      "QB to nose tackle, in plain English — what every position does, and a coach's guide to which kids tend to fit where.",
    tag: "Coaching",
    date: "2026-07-10",
    updated: "2026-07-10",
    readingTime: "6 min read",
    keywords: ["football positions explained", "football positions chart", "youth football positions", "football positions for beginners"],
    body: [
      { p: "Whether you are a new coach setting a lineup or a parent trying to follow the game, football's positions can look like alphabet soup. Here is every position on offense, defense, and special teams in plain language — plus, for coaches, a quick guide to which kids tend to fit where." },
      { download: { href: "/downloads/football-depth-chart.pdf", label: "Football Depth Chart Template (printable PDF)", note: "A blank chart to assign your own players by position." } },
      { h2: "Offense" },
      { p: "The offense's job is to move the ball and score. The quarterback (QB) takes the snap and runs the play — put your smartest, most composed player here, not necessarily your best athlete. The running back (RB) carries the ball and blocks, so this wants a strong, decisive runner. A fullback (FB), when used, is a lead blocker and short-yardage runner. Wide receivers (WR) catch passes and need speed and reliable hands. The tight end (TE) is a hybrid who both blocks and catches. Up front, the offensive line — the center (C) who snaps the ball, two guards, and two tackles — protects the quarterback and opens running lanes. Linemen should be your bigger, tougher kids who do not mind contact; footwork matters more than size at the youth level." },
      { h2: "Defense" },
      { p: "The defense's job is to stop the offense and get the ball back. The defensive line — ends on the edges and tackles or a nose tackle inside — attacks the line of scrimmage. Behind them, linebackers are the defense's engine: they tackle, cover, and blitz, so put active, instinctive kids here. In the back, the secondary — cornerbacks on the outside and safeties in the middle — covers receivers and is your last line of defense, so speed and open-field tackling matter most." },
      { h2: "Special teams" },
      { p: "Special teams cover kicks and punts and win more youth games than most coaches expect. Key roles are the kicker, punter, long snapper, and kick or punt returners. Do not treat these as afterthoughts — a reliable snapper and a returner who catches cleanly are quietly some of your most valuable players." },
      { h2: "How to assign youth players" },
      { p: "Start with body type and temperament, then refine by skill. Bigger, physical kids go to the lines; quick, coordinated kids go to skill positions and linebacker; your most composed decision-maker goes to quarterback. Give everyone a real position and rotate early in the season so you discover fits you did not expect — plenty of standout linebackers started the year at guard." },
    ],
    related: [
      { href: "/blog/football-practice-plan-template", label: "Football Practice Plan Template", note: "Free printable 90-minute plan" },
      { href: "/blog/football-depth-chart-template", label: "Football Depth Chart Template", note: "Set your starters and backups" },
      { href: "/blog/how-to-coach-youth-football", label: "How to Coach Youth Football", note: "A first-timer's guide" },
    ],
    faqs: [
      { q: "What are the football positions by number?", a: "Unlike baseball, football positions are not numbered one through nine. Jersey numbers loosely follow ranges — linemen wear 50 to 79, receivers and backs wear lower numbers — but positions are known by name and abbreviation, not a fixed number." },
      { q: "What is the easiest position for a beginner?", a: "Many new players start at running back, tight end, or on the defensive line, where responsibilities are more contained. Quarterback and cornerback ask the most of a beginner because of decision-making and open-field coverage." },
      { q: "How many players are on the field in youth football?", a: "It varies by league. Many youth programs play 11-on-11, but plenty use 9-on-9 or smaller to fit roster sizes and development goals — check your league's rules." },
    ],
  },
  {
    slug: "football-depth-chart-template",
    title: "Football Depth Chart Template (Free Printable PDF)",
    description:
      "Free editable football depth chart with first, second and third string for offense, defense and special teams. Download the PDF and fill it in for game day.",
    excerpt:
      "Your game-day map: who starts, who backs them up, and where players go when someone is out. Free printable for all three units.",
    tag: "Coaching",
    date: "2026-07-10",
    updated: "2026-12-24",
    readingTime: "4 min read",
    keywords: ["football depth chart template", "football depth chart printable", "youth football depth chart", "football lineup template"],
    body: [
      { p: "A depth chart is your game-day map: who starts, who backs them up, and where players go when someone is out. This free template lays out offense, defense, and special teams with first, second, and third string so you are never scrambling on the sideline." },
      { download: { href: "/downloads/football-depth-chart.pdf", label: "Football Depth Chart Template (printable PDF)", note: "Offense, defense, and special teams on one page." } },
      { h2: "What is in it" },
      { p: "Three sections — offense, defense, and special teams — each with every standard position and columns for first, second, and third string. Print it for your clipboard, or build and update it online so your assistants always see the current version." },
      { h2: "How to fill it out" },
      { p: "Set your starters first, then assign backups by the positions you are most likely to need mid-game. Cross-train intentionally: your best athletes should know two spots so an injury or a hot day does not leave a hole. Revisit the chart weekly — youth rosters change fast as kids develop, and the Week 1 depth chart rarely survives to Week 6." },
    ],
    related: [
      { href: "/blog/football-positions-explained", label: "Football Positions Explained", note: "Every position, plain English" },
      { href: "/blog/football-practice-plan-template", label: "Football Practice Plan Template", note: "Free printable 90-minute plan" },
      { href: "/blog/football-roster-template", label: "Football Roster Template", note: "Free printable roster" },
    ],
    faqs: [
      { q: "What is a football depth chart?", a: "It is a chart listing each position and the players ranked behind it — starter, then backups. Coaches use it to plan substitutions, manage playing time, and adjust quickly when someone is unavailable." },
      { q: "How is a depth chart different from a lineup?", a: "A lineup is who is on the field for a given play; a depth chart is the full ranked roster by position, including backups. The lineup comes off the depth chart." },
    ],
  },
  {
    slug: "football-roster-template",
    title: "Football Roster Template (Free Printable)",
    description:
      "A free printable football roster template with jersey numbers, positions, and parent contacts — download the PDF or build a live roster online in minutes.",
    excerpt:
      "Players, numbers, positions, and emergency contacts on one page you can keep in your bag. Free printable, plus a live option.",
    tag: "Coaching",
    date: "2026-07-10",
    updated: "2026-07-10",
    readingTime: "4 min read",
    keywords: ["football roster template", "football team roster printable", "youth football roster", "football roster sheet"],
    body: [
      { p: "Before the first practice you need one thing organized above all else: who is on your team and how to reach their parents. This free football roster template keeps players, jersey numbers, positions, and emergency contacts on a single page you can keep in your bag." },
      { download: { href: "/downloads/football-roster.pdf", label: "Football Roster Template (printable PDF)", note: "Numbers, positions, and parent contacts on one page." } },
      { h2: "What is on it" },
      { p: "Columns for jersey number, player name, position, grade or age, parent or guardian, phone, and an emergency contact — everything you need on the sideline in a pinch. Print a copy for your clipboard and one for each assistant." },
      { h2: "Why a live roster beats paper" },
      { p: "Paper is great for game day, but contact info changes and kids get added or moved. A live roster in the free My-Team Sports app keeps everyone's info current, lets parents update their own details, and ties into your schedule and availability so you always know who is coming." },
    ],
    related: [
      { href: "/blog/football-depth-chart-template", label: "Football Depth Chart Template", note: "Set your starters and backups" },
      { href: "/blog/football-practice-plan-template", label: "Football Practice Plan Template", note: "Free printable 90-minute plan" },
      { href: "/blog/how-to-coach-youth-football", label: "How to Coach Youth Football", note: "A first-timer's guide" },
    ],
    faqs: [
      { q: "What information should a football roster include?", a: "At minimum: player name, jersey number, position, and a parent contact plus an emergency number. Grade or age helps with league eligibility and grouping." },
      { q: "How many players do you need for a youth football team?", a: "It depends on your league's format, such as 9-on-9 or 11-on-11. Most programs carry several substitutes beyond the starters, so many youth teams roster around 16 to 25." },
    ],
  },
  {
    slug: "how-to-coach-youth-football",
    title: "How to Coach Youth Football: A First-Timer's Guide",
    description:
      "New to coaching football? A step-by-step first-season guide to safety, practice planning, positions, installing plays, playing time, and managing parents.",
    excerpt:
      "You do not need to have played in the NFL. Keep kids safe, teach a few things well, and make it fun enough that they come back next year.",
    tag: "Coaching",
    date: "2026-07-10",
    updated: "2026-07-10",
    readingTime: "6 min read",
    keywords: ["how to coach youth football", "coaching youth football", "first time football coach", "youth football coaching tips"],
    body: [
      { p: "Coaching youth football for the first time is equal parts exciting and overwhelming. The good news: you do not need to have played in the NFL. You need to keep kids safe, teach a few things well, and make it fun enough that they come back next year. Here is how to run a first season you will both be proud of." },
      { h2: "Start with safety and certification" },
      { p: "Before you teach a single play, get comfortable with contact safety. USA Football's Heads Up program teaches proper tackling and is required by many leagues — it is the single best afternoon you will spend. Learn to teach shoulder tackling on bags, manage heat and hydration, and check equipment fit." },
      { h2: "Keep it simple" },
      { p: "The most common rookie-coach mistake is installing too much. Pick a base offensive formation, a handful of running plays, and two or three pass plays — then run them until they are automatic. On defense, teach alignment and gap responsibility before anything fancy. Simple and clean beats complex and sloppy every Saturday." },
      { h2: "Teach fundamentals every practice" },
      { p: "Stance, starts, footwork, and tackling technique should appear in every single practice, not just week one. Use a practice plan template to time-box these so they do not get squeezed out by scrimmage time." },
      { h2: "Give everyone a role and manage playing time" },
      { p: "Assign every kid a real position, cross-train your athletes, and be deliberate about playing time — few things sour a season faster than a parent who feels their kid never plays. Tracking minutes and positions keeps it fair and keeps the sideline drama down." },
      { h2: "Communicate with parents early and often" },
      { p: "Set expectations before the season: the schedule, what to bring, and your philosophy on playing time and development. Most parent friction comes from a lack of information, not real disagreement. A team app that pushes schedules and reminders automatically saves you a hundred text messages." },
      { h2: "Run your first practice" },
      { p: "Show up with a written plan. Start with names and a fun movement warm-up, teach one tackling progression, install one or two plays, and end with a competitive game. Then hand out the schedule and you are off." },
    ],
    related: [
      { href: "/blog/football-practice-plan-template", label: "Football Practice Plan Template", note: "Free printable 90-minute plan" },
      { href: "/blog/football-positions-explained", label: "Football Positions Explained", note: "Every position, plain English" },
      { href: "/blog/football-depth-chart-template", label: "Football Depth Chart Template", note: "Offense, defense, special teams" },
    ],
    faqs: [
      { q: "Do I need experience to coach youth football?", a: "No. Most youth coaches are parents or volunteers. What matters is a willingness to learn contact safety, a simple plan, and patience. Complete a Heads Up or your league's certification and lean on templates for structure." },
      { q: "What is the most important thing to teach first?", a: "Safe tackling and blocking fundamentals. Technique keeps kids safe and is the foundation everything else is built on — teach it before scheme." },
      { q: "How do I handle playing-time complaints?", a: "Set expectations up front and track playing time so it is demonstrably fair. When a parent has a concern, having actual data on positions and minutes turns an argument into a conversation." },
    ],
  },
  {
    slug: "football-coaching-app-playbook-ai-coach",
    title: "Coaching Football This Season? Your Playbook, Practices, and Game Day in One App",
    description:
      "From little league to high school, run your football team on My-Team Sports — design plays on a digital gridiron, get AI game briefings and practice plans, track stats and film, and keep families in the loop. No app for parents, free to watch.",
    excerpt:
      "Little league to varsity: draw plays on a digital gridiron, get AI briefings and practice plans, and keep every family in the loop — all in one place.",
    tag: "Football",
    date: "2026-07-08",
    updated: "2026-07-08",
    readingTime: "6 min read",
    keywords: ["youth football coaching app", "football playbook app", "football practice plan", "high school football team website"],
    body: [
      { p: "Football season is almost here. Whether you coach eight-year-olds in rec ball, a middle school squad, or a Friday-night varsity team, the off-field work — the playbook, the practice plan, the schedule, the parent texts — eats the time you would rather spend coaching. My-Team Sports puts all of it in one place, with no app for families to download and no paywall for parents to watch their own kid." },
      { h2: "Build and share your playbook on a real gridiron" },
      { p: "The Coach's Playbook is a digital dry-erase board drawn on a football field. Drop your eleven (or seven for flag), draw routes, blocking, and motion, name the play, and save it to your team's playbook. Reorder plays into your install order, and mark each one visible to players or keep it hidden while you are still installing it. When it is time, print clean play sheets for the binder or the sideline." },
      { ul: [
        "Little league and rec: a simple set of run and pass plays the kids can actually remember.",
        "Junior high: install your base offense and defense, and let players study the plays on the team site between practices.",
        "High school: organize a full playbook by formation and situation, keep your best stuff hidden from public view, and print call sheets for game night.",
      ]},
      { h2: "Let the AI Assistant Coach handle the prep" },
      { p: "The AI Assistant Coach reads your roster, results, and stats and gives you a straight-talking game briefing — what is working, what to drill, and who to watch. Then the practice planner turns a quick note like 'I have 90 minutes and need to fix tackling and tempo' into a timed, station-by-station plan you can print and run. It works for tackle and flag, at every level." },
      { h2: "One team site your families actually use" },
      { p: "Every team gets a site with the roster, the schedule with RSVPs so you know who is at practice, game film from a YouTube or Vimeo link, season stats, and your win-loss record. Families open one link with a passcode — no app store, no account, and never a fee to watch their own player." },
      { h2: "Game day, handled" },
      { ul: [
        "Post the score and result, and your record badge updates across the whole site.",
        "Game-day alerts push kickoff, the final, and any schedule or field change straight to families' phones — no group-text chaos.",
        "Lightning delay or a field change an hour before kickoff? One tap and everyone knows.",
      ]},
      { h2: "Get set up before two-a-days" },
      { p: "Pick football or flag, name your team, and share the passcode. Five minutes and your staff, players, and parents are on the same page for the season. Create your team on My-Team Sports, turn on the AI Assistant Coach, and start building your playbook today." },
    ],
  },
  {
    slug: "ai-assistant-coach-for-youth-teams",
    title: "Meet the AI Assistant Coach: Briefings, Lineups, and Practice Plans in Seconds",
    description:
      "My-Team Sports includes an AI Assistant Coach that writes game briefings, suggests lineups, and builds full practice plans for any youth sport.",
    excerpt:
      "Game briefings, lineup suggestions, and a full practice plan — generated in seconds. Meet the assistant coach that never misses a practice.",
    tag: "Features",
    date: "2026-07-08",
    updated: "2026-07-08",
    readingTime: "5 min read",
    keywords: ["AI coaching assistant", "youth sports lineup generator", "AI practice plan generator", "baseball lineup helper"],
    body: [
      { p: "Most youth coaches are volunteers with day jobs. The AI Assistant Coach, built right into My-Team Sports, takes the busywork off your plate so your time goes to actually coaching the kids." },
      { h2: "Three tools, one tap" },
      { ul: [
        "Game briefings — a quick, plain-English rundown before each game: what to focus on, what to watch for, and a reminder of your game plan. Works for every sport.",
        "Lineup advisor — for baseball and softball, get a suggested batting order and field positions from your roster, so you are not scribbling a lineup in the parking lot.",
        "Practice planner — tell it how long you have and what you want to work on, and it builds a station-by-station practice plan for any sport in seconds.",
      ]},
      { h2: "How to turn it on" },
      { p: "The AI Assistant Coach is a per-team feature you switch on from your coach dashboard. Once it is enabled, the tools appear right where you manage the roster and schedule — no separate app or login." },
      { h2: "Who it helps most" },
      { ul: [
        "First-time and volunteer coaches who want a second set of eyes.",
        "Coaches juggling more than one team or more than one sport.",
        "Anyone who is short on prep time between work and the field.",
      ]},
      { p: "Spin up your team on My-Team Sports, turn on the assistant coach, and let it handle the prep while you handle the dugout." },
    ],
  },
  {
    slug: "live-scorekeeping-every-sport",
    title: "Live Scorekeeping for Every Sport — and Parents Watch in Real Time",
    description:
      "Keep score on your phone and My-Team Sports updates the team page live — full play-by-play for baseball and softball, plus a universal scoreboard for basketball, soccer, football, hockey, and volleyball.",
    excerpt:
      "Tap the score in from the dugout; grandparents three states away watch it update live. Play-by-play for baseball and softball, a clock-and-score board for everything else.",
    tag: "Features",
    date: "2026-07-07",
    updated: "2026-07-07",
    readingTime: "5 min read",
    keywords: ["live scorekeeping app", "youth baseball scorekeeper", "live game score for parents", "team scoreboard app"],
    body: [
      { p: "Half the family can never make it to every game. Live scorekeeping means they do not have to miss it — you keep score on your phone, and the team page updates in real time for everyone watching from home." },
      { h2: "How it works" },
      { p: "Open the game on your phone and tap as the action happens. The score, the inning or clock, and the key plays push straight to your team's page. No separate scoreboard app, and no entering everything twice." },
      { h2: "Baseball and softball: full play-by-play" },
      { p: "Track balls, strikes, and outs, move runners around the bases, follow the batter at the plate, and let player stats build themselves as the game goes." },
      { h2: "Every other sport: a live scoreboard" },
      { p: "For basketball, soccer, football, flag football, hockey, and volleyball, a universal scoreboard keeps the score, the period or quarter, and the game clock — live for parents in the stands and at home." },
      { h2: "Why families love it" },
      { ul: [
        "Grandparents and relatives far away can follow along in real time.",
        "Working parents stuck at the office still catch the game.",
        "You end up with a clean record of every game, not a smudged notebook.",
      ]},
      { p: "It is all built into your My-Team Sports team page — nothing extra to install for you or for the parents following along." },
    ],
  },
  {
    slug: "coachs-playbook-draw-and-print-plays",
    title: "The Coach's Playbook: Draw Up Plays on a Dry-Erase Board, Then Print Them",
    description:
      "Design plays on a digital dry-erase board built for your sport — football, flag, soccer, basketball, hockey, volleyball, and more — save them to your team, and print clean sheets for game day.",
    excerpt:
      "A digital dry-erase board for every field and court. Draw the play, save it to your team, print a clean sheet for the sideline.",
    tag: "Features",
    date: "2026-07-05",
    updated: "2026-07-05",
    readingTime: "4 min read",
    keywords: ["youth football playbook", "flag football plays", "digital play designer", "coach playbook app"],
    body: [
      { p: "Coaching a play used to mean a laminated card and a lot of squinting. The Coach's Playbook gives you a digital dry-erase board for your sport, so you can design plays, save them, and hand players something clean to follow." },
      { h2: "Draw it on the right field" },
      { p: "The board matches your sport: football and flag get a gridiron, soccer gets a pitch, basketball a court, hockey a rink, volleyball a court, and baseball and softball a diamond. Place your players, draw routes and movement, and name the play." },
      { h2: "Save, organize, and control who sees it" },
      { ul: [
        "Save plays to your team so they are there every game.",
        "Reorder them into the sequence you want.",
        "Mark each play visible to the team, or keep it hidden while you are still working on it.",
      ]},
      { h2: "Print clean sheets for game day" },
      { p: "When it is go time, print your plays as clean sheets for the sideline or the team binder — no more redrawing the same play on a whiteboard every week." },
      { p: "The Playbook is part of every team on My-Team Sports, across all the sports it supports." },
    ],
  },
  {
    slug: "game-day-alerts-team-notifications",
    title: "Never Miss a Game Update: Game-Day Alerts for Your Whole Team",
    description:
      "Send instant notifications for announcements, game start and final scores, and last-minute schedule changes — straight to every family's phone, with no app store download and no group-text chaos.",
    excerpt:
      "Rainout at 5 p.m.? One tap and every family knows. Announcements, game start and final, and schedule changes — pushed straight to phones.",
    tag: "Features",
    date: "2026-07-04",
    updated: "2026-07-04",
    readingTime: "4 min read",
    keywords: ["team notification app", "game day reminders", "youth sports schedule change alerts", "team announcement app"],
    body: [
      { p: "It is 5 p.m., the field just flooded, and the game is off. With a group text you are left hoping everyone sees it in time. With game-day alerts, one tap notifies every family instantly." },
      { h2: "What gets pushed" },
      { ul: [
        "Announcements you post to the team.",
        "Game start and final scores, so families know when to tune in and how it ended.",
        "Schedule changes — reschedules, cancellations, and location changes — the moment you make them.",
      ]},
      { h2: "Each family controls their own alerts" },
      { p: "Notifications are per device, so every parent chooses what they want to hear about. Nobody gets buried, and nobody misses the update that matters." },
      { h2: "No app store required" },
      { p: "Alerts work through the web — families tap once to turn them on, with nothing to download from an app store. On iPhones they add the team to the home screen first, which takes only a few seconds." },
      { p: "It is all part of your My-Team Sports team page — the same place your roster, schedule, and scores already live." },
    ],
  },
  {
    "slug": "youth-baseball-practice-plan",
    "title": "Baseball Practice Plan Template (Free Printable PDF)",
    "description": "Free printable 90-minute youth baseball practice plan: warm-up, throwing progression, three rotating stations, team defense, situational scrimmage and wrap-up, with a station rotation grid and a blank version for your own drills.",
    "excerpt": "A 90-minute practice that keeps kids moving: three stations, a rotation grid, and a blank page so next week's plan is written before you leave the house.",
    "tag": "Baseball",
    "date": "2026-10-17",
    "updated": "2026-07-06",
    "readingTime": "6 min read",
    "keywords": [
      "baseball practice plan template",
      "youth baseball practice plan pdf",
      "printable baseball practice plan",
      "90 minute baseball practice plan",
      "little league practice plan template",
      "baseball practice schedule template",
      "baseball practice stations",
      "softball practice plan template"
    ],
    "body": [
      {
        "p": "The difference between a practice that develops players and one that just burns 90 minutes is structure. When kids rotate through short, focused stations they get more reps, stay engaged, and spend less time standing in line. This printable is that structure on one page: the filled-in 90-minute plan with a station rotation grid on page 1, and the same frame blank on page 2 so next week's plan is written before you leave the house. Print it, fold it, put it in your back pocket."
      },
      {
        "download": {
          "href": "/downloads/baseball-practice-plan.pdf",
          "label": "Baseball Practice Plan Template (printable PDF, 2 pages)",
          "note": "Page 1: the filled-in 90-minute plan with a station rotation grid, group boxes and an equipment/absent/notes box. Page 2: the same frame blank, with a who-struggled-with-what section for next week. Works for softball too. Free, no email required."
        }
      },
      {
        "h2": "Before you start"
      },
      {
        "p": "Show up with a plan written on an index card or your phone, and recruit one or two parent helpers to run stations. With helpers you can split the team into small groups and triple the number of reps each kid gets."
      },
      {
        "h2": "The 90-minute plan"
      },
      {
        "ol": [
          "Warm-up and dynamic stretch (10 min): light jog, arm circles, high knees, and a few short sprints. Loose bodies throw harder and get hurt less.",
          "Throwing progression (10 min): partners start close and step back after every five clean throws. Emphasize footwork and hitting a target, not raw velocity.",
          "Fundamental stations (30 min): split into three groups and rotate every 10 minutes — fielding ground balls, catching fly balls, and hitting off a tee or soft toss.",
          "Team defense (20 min): walk through situations at game speed — who covers which base, where the throw goes, and who backs up the play.",
          "Situational scrimmage (15 min): runners on base, live at-bats, real decisions. This is where practice starts to look like a game.",
          "Wrap-up (5 min): one thing the team did well, one thing to work on, and a reminder of the next game or practice time."
        ]
      },
      {
        "h2": "Coaching tips that make it stick"
      },
      {
        "ul": [
          "Give one cue at a time. Kids can fix one thing, not five.",
          "Reps beat lectures. If a group is standing and listening for more than a minute, shorten it.",
          "End on something fun and competitive — a relay, a home-run derby, or a fielding challenge.",
          "Jot down who struggled with what, so next week's plan targets it."
        ]
      },
      {
        "h2": "Track it so it compounds"
      },
      {
        "p": "Practice pays off fastest when you can see progress. Logging simple stats and notes across a season shows which players are trending up and where the team keeps breaking down. If you run your team on My-Team Sports, the roster, schedule, and stats live in one place — and the AI practice planner can generate a fresh plan for any sport in seconds."
      }
    ],
    "faqs": [
      {
        "q": "How long should a youth baseball practice be?",
        "a": "Ninety minutes is the sweet spot for 8–12 year olds: long enough for three ten-minute station rotations plus team defense and a scrimmage, short enough that nobody is standing around by the end. Younger teams can run the same plan in 60 minutes by cutting the stations to one rotation."
      },
      {
        "q": "What are the stations in the practice plan?",
        "a": "Three ten-minute stations run at the same time with the team split into groups: ground balls, fly balls, and hitting off a tee or soft toss. Groups rotate every ten minutes, so every kid gets all three and three times the reps of a single-line drill."
      },
      {
        "q": "Can I use this for softball practice?",
        "a": "Yes. The structure — warm-up, throwing progression, stations, team defense, situational scrimmage, wrap-up — is the same for softball. Swap the drills inside the stations for your age group."
      },
      {
        "q": "How many coaches do I need to run it?",
        "a": "One per station, so three, and parent helpers count. If you have two, run two stations and make the third a self-run tee station with a bucket of balls."
      }
    ],
    "related": [
      {
        "href": "/blog/baseball-tryout-evaluation-form",
        "label": "Baseball Tryout Evaluation Form",
        "note": "Pick the roster that runs this practice"
      },
      {
        "href": "/blog/baseball-pitch-count-tracker-template",
        "label": "Pitch Count Tracker",
        "note": "Game-day arm care"
      },
      {
        "href": "/blog/baseball-lineup-card-template",
        "label": "Baseball Lineup Card",
        "note": "Batting order and positions by inning"
      }
    ]
  },
  {
    slug: "share-team-schedule-and-photos-without-an-app",
    title: "The Easiest Way to Share Your Team's Schedule and Photos (No App Required)",
    description:
      "Tired of group texts and app downloads? Here is how to share your youth team's schedule, roster, and photos with every parent using one simple link.",
    excerpt:
      "Group texts lose the photos and bury the schedule. Here is a simpler system every parent can use with one link — no app, no logins.",
    tag: "Team Management",
    date: "2026-06-28",
    updated: "2026-06-28",
    readingTime: "5 min read",
    keywords: ["share team schedule with parents", "team communication app", "youth sports team website", "share team photos with parents"],
    body: [
      { p: "If your team runs on a group text, you already know the problems: the schedule scrolls away in a sea of thumbs-up replies, photos get compressed into mush, and the one parent who muted the thread misses every update. There is a simpler way to keep everyone on the same page." },
      { h2: "What parents actually need" },
      { ul: [
        "The schedule, with times, locations, and any last-minute changes.",
        "The roster and who to contact.",
        "Photos and highlights they can actually download.",
        "A heads-up when a game is rained out or moved.",
      ]},
      { h2: "The problem with group texts and apps" },
      { p: "Group texts were never meant to be a system of record. Important details get buried, and there is no single place to check. Dedicated apps fix that but create a new problem: every parent, grandparent, and babysitter has to download software and create an account just to see when the next game is." },
      { h2: "The one-link approach" },
      { p: "The simplest system is a single team page everyone opens with one link. The schedule lives in one place, photos stay full quality, and anyone with the link can see it without installing anything. You update it once, and everyone has the latest." },
      { h2: "How to set it up" },
      { ol: [
        "Create a team page and add your schedule and roster.",
        "Set a simple passcode so only your team families can get in.",
        "Share the link and passcode once in your existing group chat.",
        "Post photos and announcements to the page instead of the text thread.",
      ]},
      { h2: "Keep it private" },
      { p: "You do not want your kids' roster and game locations on the open internet. Choose a tool that gates the page behind a passcode you control, so the information stays with your team families and no one else." },
      { h2: "Do it in five minutes" },
      { p: "This is exactly what My-Team Sports was built for: a passcode-protected team website with the schedule, roster, stats, photos, and game film in one place — no app to download and no account for parents to create. Grandparents three states away open one link and see everything." },
    ],
  },
  {
    slug: "baseball-scorekeeping-app",
    title: "Baseball Scorekeeping App: Score From the Dugout, Family Watches Live",
    description:
      "Keep the book on your phone — balls, strikes, outs, and runners — while My-Team Sports updates your team page live for every parent and grandparent who couldn't make the game.",
    excerpt:
      "Tap the game in pitch by pitch from the dugout. The team page updates live, stats build themselves, and grandma three states away sees every run.",
    tag: "Baseball",
    date: "2026-07-11",
    updated: "2026-07-11",
    readingTime: "5 min read",
    keywords: ["baseball scorekeeping app", "youth baseball scorekeeper", "live baseball score for parents", "baseball scorebook app"],
    body: [
      { p: "Every youth baseball team has a scorekeeper, and every scorekeeper knows the two classic endings: a paper book smudged beyond reading, or a scoring app so fussy the game gets ahead of you by the third inning. Meanwhile half the family — the parent stuck at work, the grandparents two states over — is texting 'what's the score?' There is a simpler way to do the whole job at once." },
      { h2: "Score the game the way you already think about it" },
      { p: "My-Team Sports gives baseball full play-by-play scoring on your phone: track balls, strikes, and outs, move runners around the bases, and follow each batter at the plate. You tap what happens as it happens — no double entry into a separate scoreboard, no deciphering pencil marks after the game." },
      { h2: "The team page updates live" },
      { p: "Everything you tap pushes straight to your team's page in real time — the score, the inning, and the key plays. Anyone with your team link can follow the game as it unfolds, which turns 'what's the score?' texts into 'great win!' texts." },
      { h2: "Stats build themselves" },
      { p: "Because you scored the game pitch by pitch, player stats accumulate on their own across the season. No spreadsheet on Sunday night, no arguing about who actually had two hits — the book is clean, digital, and permanent." },
      { h2: "Who this matters for" },
      { ul: [
        "The scorekeeper parent, who gets one job instead of three.",
        "Working parents who catch the game live from a desk.",
        "Grandparents and far-away family who never miss an at-bat.",
        "The coach, who gets a season of stats without lifting a pencil.",
      ]},
      { p: "Live scorekeeping is built into every team on My-Team Sports, right next to the schedule, roster, and photos — and parents never pay to watch their own kid. Set your team up in about five minutes, then hand the phone to your scorekeeper at the next game." },
    ],
    related: [
      { href: "/blog/baseball-score-sheet-template", label: "Baseball Score Sheet", note: "Scorebook page plus a simple sheet" },
      { href: "/blog/youth-baseball-practice-plan", label: "Youth Baseball Practice Plan", note: "A practice that keeps kids moving" },
      { href: "/blog/live-scorekeeping-every-sport", label: "Live Scorekeeping for Every Sport", note: "How it works across sports" },
    ],
    faqs: [
      { q: "Can parents watch the game score live?", a: "Yes. Everything the scorekeeper enters — score, inning, and key plays — updates the team page in real time, so any family member with the team link can follow along from anywhere." },
      { q: "Does the app track player stats?", a: "Yes. Because games are scored play by play, batting and fielding stats build automatically over the season — no separate spreadsheet needed." },
      { q: "Do parents need to download an app to follow the game?", a: "No. The live score is part of your team's web page. Families open one link with the team passcode — nothing to install and no account to create." },
    ],
  },
  {
    slug: "softball-scorekeeping-app",
    title: "Softball Scorekeeping App: Pitch-by-Pitch Scoring Parents Can Watch Live",
    description:
      "Score your softball games on your phone with full play-by-play — balls, strikes, outs, and runners — while families follow the game live on your team page.",
    excerpt:
      "Fastpitch or slowpitch, score it pitch by pitch from the bench. Stats build automatically and every family follows live with one link.",
    tag: "Softball",
    date: "2026-07-11",
    updated: "2026-07-11",
    readingTime: "5 min read",
    keywords: ["softball scorekeeping app", "fastpitch scorebook app", "live softball score for parents", "youth softball stats"],
    body: [
      { p: "Softball scorekeeping has all the complexity of baseball's — runners, counts, outs, substitutions — plus tournament weekends where you play four games in one day and nobody's paper book survives past pool play. If you are the team's book parent, your phone can do this job better." },
      { h2: "Full play-by-play, built for the diamond" },
      { p: "My-Team Sports scores softball with the same pitch-by-pitch engine as baseball: track balls, strikes, and outs, move runners around the bases, and follow each batter at the plate. Tap the game in as it happens and the book keeps itself." },
      { h2: "Families follow live" },
      { p: "The score, the inning, and the key plays push straight to your team page in real time. On tournament weekends that is a superpower — the families who stayed home for a sibling's game, the grandparents who cannot travel, and the parent shuttling between fields all see the same live game." },
      { h2: "A season of stats, no Sunday-night spreadsheet" },
      { p: "Scoring play by play means batting stats accumulate automatically across the season. When awards night comes, the numbers are already there — clean, complete, and free of pencil-smudge disputes." },
      { h2: "One page for the whole season" },
      { p: "The live score lives on the same passcode-protected team page as your schedule, roster, RSVPs, and photos. Families open one link; there is no app to download and no account to create, and parents never pay to follow their own kid. If you also want help with lineups, the AI Assistant Coach can suggest a batting order and field positions straight from your roster." },
    ],
    related: [
      { href: "/blog/live-scorekeeping-every-sport", label: "Live Scorekeeping for Every Sport", note: "How it works across sports" },
      { href: "/blog/ai-assistant-coach-for-youth-teams", label: "The AI Assistant Coach", note: "Briefings, lineups, and practice plans" },
      { href: "/blog/share-team-schedule-and-photos-without-an-app", label: "Share Schedule & Photos", note: "One link, no app" },
    ],
    faqs: [
      { q: "Does the app support fastpitch and slowpitch softball?", a: "Yes. The play-by-play scoring engine works for softball at any level — track the count, outs, and runners the same way regardless of pitch style." },
      { q: "Can it suggest a batting order?", a: "Yes — the optional AI Assistant Coach includes a lineup advisor for baseball and softball that suggests a batting order and field positions from your roster." },
      { q: "How do families follow the game?", a: "They open your team page with a link and passcode — the score updates live as the scorekeeper enters plays. No app store, no accounts, and it's always free for parents." },
    ],
  },
  {
    slug: "basketball-live-scoreboard-app",
    title: "A Live Basketball Scoreboard in Every Parent's Pocket",
    description:
      "Run a live scoreboard for your youth basketball games from your phone — score, quarter, and clock — so every family follows the game in real time on your team page.",
    excerpt:
      "Score, quarter, and clock — kept from the bench on a phone, watched live by every family who couldn't be in the gym.",
    tag: "Basketball",
    date: "2026-07-11",
    updated: "2026-07-11",
    readingTime: "4 min read",
    keywords: ["basketball scoreboard app", "live basketball score for parents", "youth basketball scorekeeping", "team scoreboard app"],
    body: [
      { p: "Youth basketball moves fast — four quarters gone in an hour, and if a family missed the game, they missed it. A live scoreboard changes that: one person on the bench keeps score on a phone, and everyone who couldn't be in the gym watches the game unfold in real time." },
      { h2: "Simple on purpose" },
      { p: "Basketball on My-Team Sports uses the universal live scoreboard: the score, the quarter, and the game clock, kept with a few taps from the bench. It is deliberately lighter than baseball-style play-by-play — a parent volunteer can run it the first time with zero training and still never fall behind the game." },
      { h2: "Live for everyone with the link" },
      { p: "The scoreboard pushes to your team's page in real time. The parent at work refreshes at the buzzer of every quarter; the grandparents who live too far to drive catch every lead change. When the final horn sounds, post the result and your team's record updates across the site." },
      { h2: "Part of the team page, not another app" },
      { ul: [
        "No separate scoreboard app to install — it is built into your team's web page.",
        "Families follow with one link and a passcode. No accounts, and always free for parents.",
        "The final score lands next to your schedule, roster, and photos — one home for the season.",
      ]},
      { p: "If you want game-day to run itself even further, pair the scoreboard with game-day alerts: families get a push when the game goes final, with the score attached. Set up your team on My-Team Sports in about five minutes and hand the scoreboard to a bench parent this weekend." },
    ],
    related: [
      { href: "/blog/basketball-rotation-chart", label: "Basketball Rotation Chart", note: "Fair minutes, planned ahead" },
      { href: "/blog/game-day-alerts-team-notifications", label: "Game-Day Alerts", note: "Push updates to every family" },
      { href: "/blog/live-scorekeeping-every-sport", label: "Live Scorekeeping for Every Sport", note: "How it works across sports" },
    ],
    faqs: [
      { q: "Can parents watch the basketball score live from home?", a: "Yes. The scoreboard — score, quarter, and clock — updates your team page in real time for anyone with the team link and passcode." },
      { q: "Is it hard to keep the scoreboard during a fast game?", a: "No. It is a simple score-quarter-clock board designed to be run with a few taps, so a first-time volunteer can keep up without missing the action." },
      { q: "Do families need to download anything?", a: "No. The live scoreboard is part of the team's web page — one link, one passcode, nothing to install, and free for parents." },
    ],
  },
  {
    slug: "ai-soccer-practice-planner",
    title: "AI Soccer Practice Planner: A Themed Session in Seconds",
    description:
      "Tell the AI practice planner how long you have and what to work on — it builds a timed, station-by-station youth soccer session that follows the no-laps, no-lines, no-lectures rule.",
    excerpt:
      "\"75 minutes, work on spacing and first touch\" — and a full session comes back, timed block by block. Practice prep in the school pickup line.",
    tag: "Soccer",
    date: "2026-07-11",
    updated: "2026-07-11",
    readingTime: "5 min read",
    keywords: ["soccer practice plan generator", "AI soccer practice planner", "youth soccer practice plan app", "soccer training session builder"],
    body: [
      { p: "Every volunteer soccer coach knows the Tuesday-night scramble: practice is at six, work ran long, and the plan is a blank page. A good session takes real thought — warm-up flow, a theme, small-sided games that fit your numbers. The AI practice planner does that thinking in seconds, so you show up with a script instead of improvising." },
      { h2: "Describe the practice you need" },
      { p: "Tell it what you are working with, in plain words: 'I have 75 minutes and twelve U10s — we need to fix spacing and first touch.' The planner turns that into a timed, station-by-station session you can read from your phone or print for your clipboard." },
      { h2: "It plans the way good coaches plan" },
      { p: "The sessions follow the structure that development academies use for youth players: balls out early, every kid touching the ball in the first minutes, one theme threaded through the middle blocks, and small-sided games carrying the back half — no laps, no lines, no lectures. You stay in charge of the coaching; the planner just handles the architecture." },
      { h2: "A fresh plan every week, not the same one recycled" },
      { p: "Because you describe each week's need, the plan changes as your team does. Lost 3–0 because nobody spread out? Ask for a spacing session. Rainy week with half the roster? Ask for a 45-minute plan for eight players. It adjusts to the time, the numbers, and the theme every single time." },
      { h2: "Turn it on for your team" },
      { p: "The practice planner is part of the AI Assistant Coach on My-Team Sports — a per-team feature you switch on from the coach dashboard, where it joins game briefings before each match. Your roster, schedule, and team page are already there; the planner just removes the last piece of weekly homework. If you prefer to start with the classic method, grab the free printable 75-minute template and let the AI take over when the season gets busy." },
    ],
    related: [
      { href: "/blog/soccer-practice-plan-template", label: "Soccer Practice Plan Template", note: "The free printable 75-minute session" },
      { href: "/blog/soccer-drills-for-beginners", label: "Soccer Drills for Beginners", note: "Fun drills that teach" },
      { href: "/blog/ai-assistant-coach-for-youth-teams", label: "The AI Assistant Coach", note: "Briefings, lineups, and practice plans" },
    ],
    faqs: [
      { q: "How does an AI soccer practice planner work?", a: "You tell it your session length, roster size, and what you want to work on; it generates a timed, station-by-station plan built on youth-development principles like small-sided games and maximum touches." },
      { q: "Can I customize the generated practice plan?", a: "Yes — the plan is a starting script, and you ask for a different length, theme, or focus any time. Coaches adjust on the field as always; the planner saves the prep time, not the coaching." },
      { q: "Is the AI practice planner soccer-only?", a: "No. The same planner inside the AI Assistant Coach builds sessions for any sport your team plays on My-Team Sports — soccer, basketball, baseball, football, and more." },
    ],
  },
  {
    slug: "ai-basketball-practice-planner",
    title: "AI Basketball Practice Planner: Build Tonight's Practice in Seconds",
    description:
      "Tell the AI practice planner your gym time and focus — ball-handling, defense, spacing — and get a timed, station-by-station youth basketball practice you can run off your phone.",
    excerpt:
      "One hour of gym time, ten kids, need to fix ball-handling and free throws — and the plan comes back timed to the minute.",
    tag: "Basketball",
    date: "2026-07-11",
    updated: "2026-07-11",
    readingTime: "5 min read",
    keywords: ["basketball practice plan generator", "AI basketball practice planner", "youth basketball practice plan app", "basketball practice builder"],
    body: [
      { p: "Gym time is the scarcest resource in youth basketball. You get one hour, maybe two nights a week, and every minute a kid spends standing in line is a minute of court time your league paid for and nobody used. A tight plan is the difference — and the AI practice planner writes one in the time it takes to walk from the parking lot to the gym door." },
      { h2: "Say what you need, get a session back" },
      { p: "Tell the planner your time, your numbers, and your focus: 'one hour, ten kids, we need ball-handling and help defense.' It returns a station-by-station practice with times on every block — warm-up, skill stations, the teaching theme, and game-speed play to finish." },
      { h2: "Built for how kids actually learn basketball" },
      { p: "Good youth practices keep every kid with a ball as much as possible, teach one idea at a time, and end with small-sided play where the idea shows up in a real game. The planner structures sessions that way by default — stations instead of lines, reps instead of speeches — so your hour of gym time turns into an hour of actual basketball." },
      { h2: "Adapts to the week you are having" },
      { ul: [
        "Got blown out on the boards Saturday? Ask for a rebounding-heavy session.",
        "Only eight kids because of a school event? The plan resizes.",
        "Half court instead of full court this week? Tell it, and the stations fit the space.",
      ]},
      { h2: "Part of your team's home base" },
      { p: "The practice planner lives inside the AI Assistant Coach on My-Team Sports — flip it on from your coach dashboard and it appears next to your roster, schedule, and rotation planning. Before games it writes you a plain-English briefing too. Pair it with the printable rotation chart and your whole week — practice, minutes, game day — is planned before you leave the couch." },
    ],
    related: [
      { href: "/blog/basketball-practice-plan-template", label: "Basketball Practice Plan Template", note: "The free printable session" },
      { href: "/blog/basketball-rotation-chart", label: "Basketball Rotation Chart", note: "Fair minutes, planned ahead" },
      { href: "/blog/ai-assistant-coach-for-youth-teams", label: "The AI Assistant Coach", note: "Briefings, lineups, and practice plans" },
    ],
    faqs: [
      { q: "How does the AI build a basketball practice plan?", a: "You give it your session length, roster size, and focus areas; it returns a timed, station-by-station plan that favors stations over lines and finishes with small-sided, game-speed play." },
      { q: "Can it plan for limited gym time or half court?", a: "Yes. Tell it the time and space you actually have — 45 minutes, half court, eight players — and the session is built to fit." },
      { q: "Does it replace coaching judgment?", a: "No. It writes the structure so you spend your energy teaching. You can regenerate or adjust any plan, and you run the floor as always." },
    ],
  },
  {
    slug: "ai-baseball-practice-plan-generator",
    title: "AI Baseball Practice Plans — and a Lineup Advisor for Game Day",
    description:
      "Generate station-by-station youth baseball practices in seconds, then let the AI lineup advisor suggest a batting order and field positions straight from your roster.",
    excerpt:
      "Practice plans built around stations, not lines — plus a lineup advisor that ends the parking-lot batting-order scribble.",
    tag: "Baseball",
    date: "2026-07-11",
    updated: "2026-07-11",
    readingTime: "5 min read",
    keywords: ["baseball practice plan generator", "AI baseball practice planner", "youth baseball lineup generator", "baseball batting order app"],
    body: [
      { p: "Baseball practice has a bad default: one kid batting, one coach pitching, and ten kids in the outfield studying dandelions. Breaking that pattern takes a stations plan — and writing a fresh one every week is exactly the homework that volunteer coaches never have time for. That is the job the AI practice planner does in seconds." },
      { h2: "Stations, not standing around" },
      { p: "Tell the planner your practice length, your roster size, and what needs work — 'ninety minutes, twelve kids, fix throwing accuracy and base running' — and it returns a timed, station-by-station session. Small groups rotate through hitting, fielding, and throwing work, so every kid gets ten times the reps of a one-line practice." },
      { h2: "The lineup advisor ends the parking-lot scribble" },
      { p: "Baseball and softball coaches get a second tool: the AI lineup advisor reads your roster and suggests a batting order and field positions for game day. You review it, drag what you disagree with, and post it — instead of scribbling nine names on a wrinkled index card while families watch you think." },
      { h2: "A briefing before every game" },
      { p: "The same AI Assistant Coach writes a plain-English game briefing from your roster, results, and stats: what has been working, what to drill next, and what to watch for today. It is the assistant coach who never misses a practice and never argues about the batting order." },
      { h2: "Turn it on in the dashboard" },
      { p: "The AI Assistant Coach is a per-team feature you enable from your My-Team Sports coach dashboard, where your roster, schedule, and live scorekeeping already live. Score your games pitch by pitch and the stats that feed those briefings build themselves. Start with the free printable practice plan if you like — the AI is there when the season speeds up." },
    ],
    related: [
      { href: "/blog/youth-baseball-practice-plan", label: "Youth Baseball Practice Plan", note: "The free printable stations plan" },
      { href: "/blog/baseball-scorekeeping-app", label: "Baseball Scorekeeping App", note: "Pitch-by-pitch, live for families" },
      { href: "/blog/ai-assistant-coach-for-youth-teams", label: "The AI Assistant Coach", note: "Briefings, lineups, and practice plans" },
    ],
    faqs: [
      { q: "Can AI really suggest a youth baseball lineup?", a: "Yes — the lineup advisor suggests a batting order and field positions from your roster. It is a suggestion, not a mandate: you adjust anything before posting, and you stay the manager." },
      { q: "What makes a good youth baseball practice plan?", a: "Small-group stations instead of one long line: kids rotate through hitting, fielding, and throwing so everyone gets constant reps. The AI planner builds sessions on that structure by default." },
      { q: "Do I need to track stats for the AI briefings to work?", a: "The briefings get sharper as results and stats accumulate — and if you use the built-in live scorekeeping, those stats build automatically as you score each game." },
    ],
  },
  {
    slug: "flag-football-play-designer",
    title: "Flag Football Play Designer: Draw, Save, and Print Your Plays",
    description:
      "Design flag football plays on a digital gridiron — drop your players, draw routes and motion, save plays to your team, and print clean sheets for game day.",
    excerpt:
      "Drop your five or seven, draw the routes, name the play, print the sheet. A digital dry-erase board that remembers everything.",
    tag: "Flag Football",
    date: "2026-07-11",
    updated: "2026-07-11",
    readingTime: "5 min read",
    keywords: ["flag football play designer", "flag football play maker", "flag football playbook app", "youth flag football plays"],
    body: [
      { p: "Flag football is a play-calling sport. With five or seven kids a side and no blocking to hide behind, the team whose receivers run real routes to real spots wins — which means the coach who can draw, teach, and remember plays has the edge. The Coach's Playbook turns that into a five-minute job instead of a laminated-card craft project." },
      { h2: "Draw on a real gridiron" },
      { p: "The play designer gives you a digital dry-erase board drawn on a football field. Drop your players — five or seven for flag — draw each route and motion, and name the play something the kids will remember. 'Trips Right Corner' beats 'that one where Ava goes deep.'" },
      { h2: "Your playbook, organized and controlled" },
      { ul: [
        "Save every play to your team, so the playbook is there all season.",
        "Reorder plays into your install order or your game-day call sheet sequence.",
        "Mark plays visible to the team so players study them from the team site during the week — or keep new ones hidden until you have taught them.",
      ]},
      { h2: "Print clean sheets for the sideline" },
      { p: "When it is time to coach, print your plays as clean sheets for a wristband insert, the sideline clipboard, or the team binder. No more redrawing the same play on a whiteboard every Saturday morning." },
      { h2: "Five plays are enough — make them count" },
      { p: "A youth flag team needs a handful of plays run well, not a binder run badly: a quick out, a crossing pattern, a corner shot, a sweep, and a trick play for the fourth quarter. Draw them once in the playbook, let the kids study them at home, and spend practice on the running, not the remembering. The Playbook comes with every team on My-Team Sports — the same page that holds your schedule, roster, and live scoreboard." },
    ],
    related: [
      { href: "/blog/flag-football-play-sheet-template", label: "Flag Football Play Sheet", note: "The free printable template" },
      { href: "/blog/flag-football-practice-plan-template", label: "Flag Football Practice Plan", note: "A session that teaches the routes" },
      { href: "/blog/coachs-playbook-draw-and-print-plays", label: "The Coach's Playbook", note: "How the play designer works" },
    ],
    faqs: [
      { q: "Can players see the plays at home?", a: "Yes — mark a play visible and players can study it on the team site during the week. Plays you are still installing can stay hidden until you are ready." },
      { q: "Does it work for 5v5 and 7v7 flag football?", a: "Yes. You place the players yourself on the gridiron, so any flag format works — 5v5, 7v7, or whatever your league runs." },
      { q: "Can I print my flag football plays?", a: "Yes. Print clean play sheets for the sideline, a binder, or wristband inserts — every play you have saved, in the order you set." },
    ],
  },
  {
    slug: "basketball-play-designer",
    title: "Free Basketball Play Designer: Draw & Print Plays Online",
    description:
      "Draw basketball plays free in your browser — no download. Sketch cuts, screens and drives on a real half-court, save your sets, and print clean bench sheets.",
    excerpt:
      "Sketch the give-and-go on a real court diagram, save it, and let the kids study it before practice. No whiteboard required.",
    tag: "Basketball",
    date: "2026-07-11",
    updated: "2026-08-03",
    readingTime: "4 min read",
    keywords: ["free basketball play designer","basketball play designer","draw basketball plays online","basketball playbook creator","basketball play maker","basketball play diagram","online basketball play creator","digital playbook basketball"],
    body: [
      { p: "Every youth basketball coach has drawn a beautiful play on a whiteboard, watched ten kids nod, and then watched the play evaporate the moment the ball went live. Kids remember plays they can look at more than plays they were shown once. That is the point of a play designer: draw it once, keep it, and let them see it again." },
      { h2: "Diagram on a real court" },
      { p: "The Coach's Playbook gives you a digital dry-erase board drawn on a basketball court. Place your five, sketch the cuts, screens, and passes, and name the set. Out-of-bounds plays, a simple motion entry, a press-break — each one becomes a saved diagram instead of a memory." },
      { h2: "Save it, order it, share it when ready" },
      { ul: [
        "Save plays to your team so the playbook survives the season (and the coach's phone upgrade).",
        "Reorder sets into the sequence you call them.",
        "Make a play visible for players to study from the team site, or keep it hidden until you have walked it through at practice.",
      ]},
      { h2: "Print for the bench" },
      { p: "Print clean sheets for the game binder or the bench clipboard. Timeouts are thirty seconds — pointing at a printed diagram beats sketching a new one while the ref counts you down." },
      { h2: "Keep the playbook youth-sized" },
      { p: "Three or four sets run crisply beat a dozen run vaguely: one half-court set, one baseline out-of-bounds play, one press-break, and something fun for the last minute of a blowout. Draw them in the Playbook, which comes with every team on My-Team Sports — alongside the live scoreboard, the schedule, and the AI practice planner that can build the session where you teach them." },
    ],
    related: [
      { href: "/blog/ai-basketball-practice-planner", label: "AI Basketball Practice Planner", note: "Build tonight's practice in seconds" },
      { href: "/blog/basketball-rotation-chart", label: "Basketball Rotation Chart", note: "Fair minutes, planned ahead" },
      { href: "/blog/coachs-playbook-draw-and-print-plays", label: "The Coach's Playbook", note: "How the play designer works" },
    ],
    faqs: [
      { q: "Can I diagram out-of-bounds plays?", a: "Yes — place your five anywhere on the court diagram, so baseline and sideline out-of-bounds sets work the same way as half-court plays." },
      { q: "Can players review plays between practices?", a: "Yes. Mark a set visible and players can study it on the team site during the week — repetition off the court makes the walkthrough on the court stick." },
      { q: "How many plays should a youth basketball team have?", a: "Three or four, run well: a half-court set, a baseline out-of-bounds play, a press-break, and one fun wrinkle. Add more only when those are automatic." },
    ],
  },
  {
    slug: "baseball-rainout-notifications",
    title: "Rained Out? Tell Every Baseball Family in One Tap",
    description:
      "Stop the rainout phone tree. Push instant schedule-change alerts — cancellations, reschedules, and field changes — straight to every baseball family's phone, no app required.",
    excerpt:
      "The field flooded at 4:45 and the game is at 6. One tap notifies every family — no phone tree, no 'we didn't see the text.'",
    tag: "Baseball",
    date: "2026-07-11",
    updated: "2026-07-11",
    readingTime: "4 min read",
    keywords: ["baseball rainout notification", "how to notify team of cancelled game", "youth baseball schedule change alerts", "team cancellation text"],
    body: [
      { p: "No sport gets cancelled like youth baseball. An hour of afternoon rain leaves the infield a pond, the league calls it at 4:45, and now you have until 6:00 to reach fourteen families — three of whom muted the group chat in April. Every baseball coach has run that phone tree. None of them misses it." },
      { h2: "One tap, every family" },
      { p: "With game-day alerts on your team page, a schedule change is one action: cancel, reschedule, or move the game, and every family gets a push notification on their phone the moment you make the change. Not a text that scrolls away — an alert, straight to the lock screen." },
      { h2: "What families get notified about" },
      { ul: [
        "Cancellations and reschedules, the moment you make them.",
        "Field and location changes — no more half the team at the wrong diamond.",
        "Announcements you post, game start, and the final score.",
      ]},
      { h2: "No app required — and each family picks their alerts" },
      { p: "Alerts work through the web: families tap once on the team page to turn them on, with nothing to download from an app store. (On iPhones they add the team page to the home screen first — a few seconds, once.) Notifications are per device, so each parent chooses what they want to hear about, and nobody gets buried." },
      { h2: "The rainout workflow, start to finish" },
      { ol: [
        "League calls the game. You open your team page and move or cancel the event.",
        "Every subscribed family's phone buzzes with the change.",
        "The schedule on the team page is already correct for anyone who checks it.",
        "You put your phone away. The phone tree is dead; long live the one tap.",
      ]},
      { p: "Game-day alerts are part of every team on My-Team Sports, alongside the schedule, RSVPs, live scorekeeping, and photos — one page that answers the questions before families ask them." },
    ],
    related: [
      { href: "/blog/game-day-alerts-team-notifications", label: "Game-Day Alerts", note: "How push notifications work" },
      { href: "/sports/baseball-team-website", label: "Baseball Team Website", note: "Schedule, stats, and live scores" },
      { href: "/blog/share-team-schedule-and-photos-without-an-app", label: "Share Schedule & Photos", note: "Why one link beats the group text" },
    ],
    faqs: [
      { q: "How do I notify parents that a baseball game is rained out?", a: "Update the game on your team page — cancel, reschedule, or change the field — and every family that turned on alerts gets an instant push notification with the change." },
      { q: "Do parents need an app to get rainout alerts?", a: "No. Alerts are web push notifications — families enable them with one tap on the team page. iPhone users add the page to their home screen first, which takes seconds." },
      { q: "What if a parent doesn't enable notifications?", a: "The team page schedule is always current, so anyone who checks the link sees the change — and the update is also posted as an announcement they'll see on the page." },
    ],
  },
];

export function getAllPosts() {
  return [...posts].sort((a, b) => new Date(b.date) - new Date(a.date));
}

export function getPost(slug) {
  return posts.find((p) => p.slug === slug) || null;
}
