/*
 * What Kind of Lutheran Are You? — every word of the quiz, as plain data.
 * index.html holds the engine (scoring, screens, the share card); this file
 * holds the questions and the result types, so wording can change without
 * touching code. README.md explains the scoring.
 *
 * Each answer carries points on these scales (omitted = 0):
 *   s  Altar: the Sacrament, the church fathers, the church year
 *   d  Book of Concord: doctrine, rightly taught and confessed
 *   m  Mission Field: outreach, newcomers, the neighbor
 *   w  Worship, -2 (praise band) to +2 (chanted liturgy)
 *   p  Pietism: personal devotion and the warm heart
 *   i  Irenicism: common ground with other churches (Melanchthon's way)
 * An answer with s, d and m all equal pulls toward the middle.
 *
 * Tone: affectionate. Every type is a real kind of person in an LCMS pew,
 * and each one's "watch out" is the gentle ribbing a friend would give.
 */
window.WKL = {
  questions: [
    {
      q: 'Sunday, 9:58 a.m. What do you most hope to hear first?',
      a: [
        { t: 'The bell, then the crucifer leading the processional hymn.', s: 2, w: 2 },
        { t: '"In the name of the Father, and of the Son, and of the Holy Spirit," and the Confession from the hymnal.', d: 2, w: 1 },
        { t: 'The band\'s first song, and a warm "Welcome! We\'re glad you\'re here."', m: 2, w: -2 },
        { t: 'Honestly? The coffee urn gurgling in the narthex.', s: 0.5, d: 0.5, m: 0.5, i: 0.5, w: -0.5 },
      ],
    },
    {
      q: 'The pastor chants, "The Lord be with you." You…',
      a: [
        { t: 'Chant right back, full voice, the way page 15 taught you.', s: 1.5, d: 0.5, w: 2 },
        { t: 'Sing it, though you\'d be just as happy if he said it.', s: 0.5, d: 0.5, m: 0.5 },
        { t: 'Wait. We\'re chanting now?', m: 1.5, w: -2 },
        { t: 'Mouth the words. You never could find the note.', p: 0.5, i: 0.5, w: -0.5 },
      ],
    },
    {
      q: 'How often should the Lord\'s Supper be offered?',
      a: [
        { t: 'Every Sunday and every feast day. It\'s why we gather.', s: 2, w: 1 },
        { t: 'Every Lord\'s Day, as the Apology of the Augsburg Confession says we do.', s: 1, d: 1.5 },
        { t: 'Every other week is fine. The sermon carries a lot of the weight.', m: 1.5, w: -1 },
        { t: 'However often helps people feel close to the Lord.', p: 1.5, i: 0.5 },
      ],
    },
    {
      q: 'A visiting Methodist couple wants to come to the Lord\'s Supper.',
      a: [
        { t: 'Lovingly explain close communion, and invite them to talk with the pastor.', d: 2 },
        { t: 'The pastor talks with them before the service, so the altar rail isn\'t where they find out.', s: 1.5, d: 1 },
        { t: 'You wince. It\'s the moment you worry a visitor won\'t come back.', m: 1.5, i: 0.5 },
        { t: 'If they believe Jesus is there, why not?', i: 2 },
      ],
    },
    {
      q: 'Which book on your shelf has the most cracked spine?',
      a: [
        { t: 'The Bible. Tabs, coffee rings, and your confirmation verse underlined twice.', s: 0.5, d: 0.5, m: 0.5, p: 0.5 },
        { t: 'The Book of Concord. Nobody has ever read the Formula this hard.', d: 2 },
        { t: 'The Treasury of Daily Prayer, ribbons hanging out of every season.', s: 1.5, w: 0.5 },
        { t: 'Portals of Prayer, years of them, in a shoebox.', p: 2 },
        { t: 'A paperback on sharing your faith with the neighbors.', m: 2 },
      ],
    },
    {
      q: 'The pastor is vesting for the Divine Service. You\'d like to see…',
      a: [
        { t: 'A chasuble in the color of the season.', s: 2, w: 2 },
        { t: 'Alb and stole. Simple and right.', s: 0.5, d: 0.5, m: 0.5, w: 1 },
        { t: 'The black gown, like the old pastor in the photo in the narthex.', d: 1.5, w: -0.5 },
        { t: 'A polo shirt. Approachable matters.', m: 2, w: -2 },
      ],
    },
    {
      q: 'The music you want on a Sunday morning:',
      a: [
        { t: 'The chanted Psalm and the Introit of the day.', s: 1.5, w: 2 },
        { t: 'A Reformation chorale, every verse, organ going full.', d: 1.5, w: 1 },
        { t: 'The worship song everyone on the radio knows.', m: 1.5, w: -2 },
        { t: 'A quiet hymn during Communion, so you can pray.', p: 1.5 },
      ],
    },
    {
      q: 'The hymn you\'d sing at the top of your lungs:',
      a: [
        { t: '"A Mighty Fortress Is Our God." Obviously. Every verse, every Reformation Day.', d: 1.5, s: 0.5, w: 0.5 },
        { t: '"Let All Mortal Flesh Keep Silence," which you do not keep silent through.', s: 2, w: 1.5 },
        { t: '"Lift High the Cross," marching out the door behind it.', m: 1.5, s: 0.5 },
        { t: '"How Great Thou Art," with your eyes closed.', p: 1.5, w: -0.5 },
        { t: '"In Christ Alone," with the band.', m: 1, w: -2 },
      ],
    },
    {
      q: 'Individual confession and absolution, with the pastor:',
      a: [
        { t: 'You go regularly. Hearing "I forgive you" out loud changes everything.', s: 2, d: 0.5 },
        { t: 'Thoroughly Lutheran, right there in the Small Catechism. You should go more.', d: 1.5, s: 0.5 },
        { t: 'Sounds a bit Roman, doesn\'t it?', i: 1, m: 0.5, w: -0.5 },
        { t: 'You confess your sins to God in your own prayers each night.', p: 2 },
      ],
    },
    {
      q: 'Communion time. What does it look like at your church?',
      a: [
        { t: 'Kneeling at the rail, the common cup, the host placed on your tongue.', s: 2, w: 2 },
        { t: 'Kneeling at the rail, with individual cups. The Synod approved them in 1944, and that settles it.', d: 1, s: 0.5, w: 0.5 },
        { t: 'Standing, in a continuous line. It keeps the 10:30 on time.', m: 1.5, w: -1 },
        { t: 'Whatever the usher signals. You follow the row in front of you.', s: 0.3, d: 0.3, m: 0.3, i: 0.5 },
      ],
    },
    {
      q: 'And in the chalice?',
      a: [
        { t: 'Wine. Real wine, every time.', s: 1, d: 1, w: 0.5 },
        { t: 'Wine, with non-alcoholic wine in the middle ring of the tray for anyone who needs it.', d: 1, m: 0.5 },
        { t: 'Port, because that\'s what the altar guild buys, and nobody is going to ask.', s: 0.3, d: 0.3, m: 0.3, i: 0.5 },
        { t: 'Grape juice too, so nobody feels left out.', i: 1.5, m: 0.5, w: -0.5 },
      ],
    },
    {
      q: 'At the Synod convention, which resolution gets you to the microphone?',
      a: [
        { t: 'Anything on doctrinal discipline or church fellowship.', d: 2 },
        { t: 'Funding for new church plants and missionaries.', m: 2 },
        { t: 'Encouraging every congregation to offer the Sacrament weekly.', s: 2 },
        { t: 'The motion to adjourn for lunch.', s: 0.3, d: 0.3, m: 0.3, i: 1 },
      ],
    },
    {
      q: 'The sign of the cross:',
      a: [
        { t: 'At the Invocation, the Absolution, the end of the Creed, the Benediction, and receiving the Sacrament.', s: 2, w: 1 },
        { t: 'Every morning, because the Small Catechism says to.', d: 1.5, s: 0.5 },
        { t: 'Never really got into it.', m: 1, w: -0.5 },
        { t: 'Only when nobody\'s looking.', s: 0.5, d: 0.5, m: 0.5, i: 0.5 },
      ],
    },
    {
      q: 'What gets you most worked up?',
      a: [
        { t: 'A sermon that mixes up Law and Gospel.', d: 2 },
        { t: 'A rushed, sloppy liturgy.', s: 1.5, w: 1 },
        { t: 'Empty pews, while half the town has never heard of us.', m: 2 },
        { t: 'Christians who argue about doctrine and never seem to pray.', p: 2, i: 0.5, w: -0.5 },
      ],
    },
    {
      q: 'Your ideal Wednesday night at church:',
      a: [
        { t: 'Vespers, with the Magnificat.', s: 1.5, w: 2 },
        { t: 'Adult Bible class on the Formula of Concord.', d: 2 },
        { t: 'Serving supper and running an English class for new neighbors.', m: 1.5, s: 0.5, w: -0.5 },
        { t: 'A small group praying in someone\'s living room.', p: 2, w: -0.5 },
      ],
    },
    {
      q: 'Someone on the worship committee suggests incense for Evening Prayer.',
      a: [
        { t: '"Let my prayer be set forth before thee as incense." Psalm 141. Light it.', s: 2, w: 2 },
        { t: 'It\'s an adiaphoron: fine, once the congregation has been taught why.', d: 1.5, s: 0.5, w: 0.5 },
        { t: 'Half the choir has asthma. Maybe a candle.', s: 0.3, d: 0.3, m: 0.3, i: 0.5, w: -0.5 },
        { t: 'The visitors would think they walked into the wrong church.', m: 1.5, w: -1.5 },
      ],
    },
    {
      q: 'The Virgin Mary:',
      a: [
        { t: 'Mother of God. You keep the Annunciation on March 25 and her feast on August 15.', s: 2, w: 1 },
        { t: 'Honored as the Confessions honor her, ever-virgin, Mother of God, but never prayed to.', d: 1.5, s: 0.5 },
        { t: 'A great example of faith, like Abraham or Ruth.', m: 1, p: 0.5 },
        { t: 'We talk about her at Christmas.', i: 0.5, m: 0.5, w: -0.5 },
      ],
    },
    {
      q: 'The Methodists down the street invite you to a joint Thanksgiving Eve service.',
      a: [
        { t: 'Decline kindly. Shared worship means shared confession, and we don\'t share one.', d: 2 },
        { t: 'Run the food drive with them gladly; keep the altar separate.', d: 1, s: 1 },
        { t: 'Skip the service, but be at the community supper afterward and meet everyone.', m: 1.5 },
        { t: 'Wonderful. We agree on so much.', i: 2 },
      ],
    },
    {
      q: 'The hymnal in your pew:',
      a: [
        { t: 'Lutheran Service Book, with the Matins and Vespers pages dog-eared.', s: 1, d: 0.5, w: 1 },
        { t: 'The Lutheran Hymnal. The 1941 one. Page 15 is broken in, and nobody\'s in a hurry to change it.', d: 1.5, w: 1 },
        { t: 'There isn\'t one. The words are on the screen.', m: 1.5, w: -2 },
        { t: 'Whatever we sang growing up. You know them by heart anyway.', p: 1, s: 0.3, d: 0.3, m: 0.3 },
      ],
    },
    {
      q: 'At the door after church: "Pastor, that sermon was…"',
      a: [
        { t: '"…rightly divided."', d: 2 },
        { t: '"…so practical! I\'m going to use it this week."', m: 1, p: 1 },
        { t: '"…pointing us right to the altar."', s: 2 },
        { t: '"…under fifteen minutes. Thank you."', s: 0.5, d: 0.5, m: 0.5, i: 0.5 },
      ],
    },
    {
      q: 'The church calendar you\'d keep:',
      a: [
        { t: 'Every feast and commemoration: St. Michael, Holy Cross Day, St. Lucia.', s: 2, w: 1 },
        { t: 'The historic one-year lectionary, with Reformation Day as a high feast.', d: 1.5, s: 0.5 },
        { t: 'Sermon series on what people are facing: marriage, money, anxiety.', m: 2, w: -1 },
        { t: 'LSB\'s three-year lectionary: Series A, B and C, and the readings printed in the bulletin.', s: 0.5, d: 0.5, m: 0.5 },
      ],
    },
    {
      q: 'Confirmation, done right:',
      a: [
        { t: 'Two years of memory work and a public examination in front of the whole congregation.', d: 2, w: 0.5 },
        { t: 'First Communion once they\'re instructed, even before confirmation, as some congregations now do.', s: 1.5, d: 0.5 },
        { t: 'A retreat, a service project, and a mentor from the congregation.', m: 1.5, w: -0.5 },
        { t: 'The confirmation verse they\'ll carry for the rest of their lives.', p: 1.5 },
      ],
    },
    {
      q: 'Where would you send the youth group this summer?',
      a: [
        { t: 'A Higher Things conference. Matins at 7 a.m.!', s: 1, d: 1, w: 1 },
        { t: 'Nowhere until they\'ve memorized the Small Catechism, Table of Duties included.', d: 2 },
        { t: 'The LCMS Youth Gathering: twenty thousand Lutherans and a big stage.', m: 1.5, w: -1 },
        { t: 'A week at Bible camp, with campfire devotions.', p: 1.5, w: -0.5 },
      ],
    },
    {
      q: 'The best way to reach the neighbors?',
      a: [
        { t: 'Invite them to the Divine Service. The liturgy is the best outreach we\'ve got.', s: 1.5, w: 0.5 },
        { t: 'Teach the faith clearly. People are starving for something true.', d: 1.5 },
        { t: 'Every member a missionary: door hangers, friendship, follow-up.', m: 2, w: -0.5 },
        { t: 'Tell them what Jesus has done in your life.', p: 2 },
      ],
    },
    {
      q: 'Martin Luther:',
      a: [
        { t: 'A great doctor of the church, who\'d want you reading the fathers he read.', s: 1.5 },
        { t: 'The Reformer. The Book of Concord is my confession because it\'s true.', d: 2 },
        { t: 'A bold communicator who put the Gospel in the people\'s language and music.', m: 1.5, w: -1 },
        { t: 'Great, but Melanchthon would have been easier to have over for dinner.', i: 2 },
      ],
    },
    {
      q: 'Last one. You\'re bringing a dish to the potluck:',
      a: [
        { t: 'Grandma\'s recipe from the church cookbook. It\'s been in every edition.', d: 0.5, s: 0.5 },
        { t: 'Store-bought. You came straight from the outreach event.', m: 1 },
        { t: 'Deviled eggs, which you prayed over.', p: 1 },
        { t: 'Whatever the Methodists brought last year. It was really good.', i: 1 },
      ],
    },
  ],

  /*
   * The result types. `pole` and `blend` say where each sits on the
   * triangle, `high` whether it's the high-church (true) or low-church
   * (false) half of the pair. Extremes and the two specials are chosen
   * by the rules in index.html (README.md → "Scoring").
   */
  types: {
    evangelicalCatholic: {
      name: 'Evangelical Catholic', place: 'Altar · high church',
      tagline: 'The Mass is Lutheran, and you can quote the Apology to prove it.',
      body: 'The Divine Service is the center of everything for you: Christ\'s body and blood truly present in the Sacrament, the church year kept in full, the historic liturgy prayed with care. You\'d say you aren\'t Roman, you\'re catholic: the Reformation was about keeping the catholic faith, not leaving it.',
      habitat: 'The front pew on a weekday feast, within reach of the Sanctus bell.',
      hymn: 'Let All Mortal Flesh Keep Silence',
      read: 'Hermann Sasse, This Is My Body',
      watch: 'Not every congregation needs a thurible by Easter. Start with chanting the Words of Institution.',
      forebear: 'Martin Chemnitz, the "second Martin," who answered the Council of Trent out of the church fathers.',
      coffee: 'A pour-over, made with liturgical precision.',
    },
    campusChapel: {
      name: 'Campus Chapel Lutheran', place: 'Altar · low church',
      tagline: 'Weekly Communion, folding chairs, Compline by candlelight.',
      body: 'The Sacrament and the church year sit near the center for you, but you\'re happy with simple music in a plain room. The Lord\'s Supper doesn\'t need a pipe organ to be the Lord\'s Supper.',
      habitat: 'A university chapel at 9 p.m., one guitar playing a hymn tune softly.',
      hymn: 'All Praise to Thee, My God, This Night',
      read: 'John Kleinig, Grace upon Grace',
      watch: 'Simple is good; sloppy isn\'t. Someone still has to wash the purificators.',
      forebear: 'Philipp Nicolai, who wrote "Wake, Awake" and "O Morning Star" while praying his people through a plague.',
      coffee: 'Whatever\'s in the urn at the student center, with powdered creamer.',
    },
    page15: {
      name: 'Page 15 Lutheran', place: 'Book of Concord · high church',
      tagline: 'Your Lutheran Hymnal fell open to page 15 by itself in 1962.',
      body: 'Pure doctrine, rightly taught, and the Common Service done the way it has always been done. You know where Pieper stands on just about everything, and you\'ve noticed that Setting Three in the new hymnal is page 15 with "Thee" changed to "You," and you still say "Thee" under your breath. Change has to prove itself. The faith doesn\'t.',
      habitat: 'The 8:00 service, which has always been the 8:00 service.',
      hymn: 'Lord, Keep Us Steadfast in Your Word',
      read: 'Francis Pieper, Christian Dogmatics',
      watch: '"We\'ve never done it that way" is not in the Book of Concord. You checked.',
      forebear: 'Francis Pieper, whose Christian Dogmatics your pastor still quotes.',
      coffee: 'Folgers, black, from the same percolator since 1962.',
    },
    bibleClass: {
      name: 'Bible Class Lutheran', place: 'Book of Concord · low church',
      tagline: 'Second row, highlighter out, with a follow-up question.',
      body: 'You love doctrine the way other people love baseball statistics, and you\'re not fussy about worship style as long as what\'s preached is true. The best hour of Sunday is the one between services, when the pastor opens the Large Catechism and you get to ask about it.',
      habitat: 'Adult Bible class, with The Lutheran Study Bible and three colors of pen.',
      hymn: 'Thy Strong Word',
      read: 'Martin Luther, the Large Catechism',
      watch: 'Let someone else answer once in a while, even if they get it a little wrong. Especially then, and gently.',
      forebear: 'Johann Gerhard, who systematized everything and still found time to write the Sacred Meditations.',
      coffee: 'Drip coffee, refilled somewhere in the second half of Romans.',
    },
    lohe: {
      name: 'Löhe Lutheran', place: 'Mission Field · high church',
      tagline: 'The liturgy is the mission. Pack the hymnals for the frontier.',
      body: 'Like Wilhelm Löhe, who sent pastors to the American frontier and helped found the seminary in Fort Wayne, you think the church\'s worship and its mission are one thing. You want the neighbors in the pews, and you want them to find the real, reverent liturgy when they get there.',
      habitat: 'A church plant in a storefront that still processes behind the cross.',
      hymn: 'Lift High the Cross',
      read: 'Wilhelm Löhe, Three Books about the Church',
      watch: 'Not everyone knows what a Gradual is yet. Explain it the way someone first explained it to you.',
      forebear: 'Friedrich Wyneken, who rode the frontier looking for scattered Lutherans and wrote home begging for pastors.',
      coffee: 'Campfire coffee in a tin cup. It\'s strong, and it travels.',
    },
    ablaze: {
      name: 'Ablaze! Lutheran', place: 'Mission Field · low church',
      tagline: 'Every member a missionary, and the band starts at 10:30.',
      body: 'You can\'t stop thinking about the people in town who have never heard the Gospel. You want worship a newcomer can walk into, songs they can sing, and a church that goes out instead of waiting to be found. The message is Lutheran; the wrapping can change.',
      habitat: 'The welcome table, with name tags and the outreach sign-up sheet.',
      hymn: 'Go, Tell It on the Mountain',
      read: 'The Acts of the Apostles, chapter 2, on repeat',
      watch: 'The newcomers might love the old hymns too. Ask them before you decide for them.',
      forebear: 'Bartholomäus Ziegenbalg, who landed in India in 1706 and translated the New Testament into Tamil.',
      coffee: 'An oat milk latte from the coffee cart in the narthex.',
    },
    gnesio: {
      name: 'Gnesio-Lutheran', place: 'Altar + Book of Concord · high church',
      tagline: 'The genuine article: the full liturgy and exact doctrine, no discount on either.',
      body: '"Gnesio" means genuine, after the Lutherans who held the line after Luther died. The Sacrament and exact doctrine matter equally to you, because to you they\'re the same thing: Christ giving himself, rightly confessed. You know what the Formula of Concord says about the Lord\'s Supper, and you\'d like everyone else to know too.',
      habitat: 'A Higher Things conference, singing Matins at 7 a.m., cheerfully.',
      hymn: 'Dear Christians, One and All, Rejoice',
      read: 'The Formula of Concord, Solid Declaration',
      watch: 'You can win the argument about adiaphora and still lose the brother. Article X of the Formula says so too.',
      forebear: 'Matthias Flacius, minus the part about original sin that the Formula of Concord rejected.',
      coffee: 'Black. Unaltered.',
    },
    smallCatechism: {
      name: 'Small Catechism Lutheran', place: 'Altar + Book of Concord · low church',
      tagline: 'What does this mean? You\'re glad to tell them.',
      body: 'Your faith fits in a little book, and you mean that as the highest praise. The Commandments, the Creed, the Lord\'s Prayer, Baptism, Confession and the Sacrament of the Altar: you want them taught plainly in every home, the way Luther wrote them for the head of the family. The words matter more to you than the music.',
      habitat: 'The kitchen table, catechism open, a twelve-year-old sighing.',
      hymn: 'Our Father, Who from Heaven Above',
      read: 'The Small Catechism. Again. It\'s different every time.',
      watch: 'Not everyone memorized it at twelve. Some are learning it at sixty, and that\'s the best thing in the world.',
      forebear: 'Martin Luther, who wrote the little book "as the head of the family should teach" it.',
      coffee: 'Plain coffee. What does this mean? It means coffee.',
    },
    convention: {
      name: 'Convention Delegate', place: 'Book of Concord + Mission Field · high church',
      tagline: 'You\'ve moved, seconded and amended, and you\'d do it again.',
      body: 'Doctrine and mission both matter to you, and you think the Synod is where they meet: getting the teaching right so the church can send it out. You know Robert\'s Rules, you\'ve read the Convention Workbook, and you have opinions about the floor committees. Somebody has to.',
      habitat: 'Microphone 3, waiting to speak to the amendment to the amendment.',
      hymn: 'The Church\'s One Foundation',
      read: 'The Convention Workbook, every page',
      watch: 'Not every problem is solved by a resolution. Some are solved by a casserole.',
      forebear: 'C. F. W. Walther, the Synod\'s first president, who could chair a meeting and preach Law and Gospel the same afternoon.',
      coffee: 'Hotel conference coffee, three cups before the first ballot.',
    },
    lutheranHour: {
      name: 'Lutheran Hour Lutheran', place: 'Book of Concord + Mission Field · low church',
      tagline: 'Bringing Christ to the nations, one radio sermon at a time.',
      body: 'You want the Gospel clear and the Gospel shared. The Lutheran Hour has been doing exactly that since it first went on the air in 1930, and that\'s your kind of church: sound teaching, plainly spoken, sent as far as it will go. Style doesn\'t worry you. Silence does.',
      habitat: 'The car on Sunday morning, radio on, on the way to church.',
      hymn: 'Jesus Shall Reign',
      read: 'Lutheran Hour Ministries\' daily devotions',
      watch: 'The radio reaches the nations. You can reach the neighbor. Invite them to church.',
      forebear: 'Walter A. Maier, the first voice of The Lutheran Hour.',
      coffee: 'A thermos for the drive to church.',
    },
    mercy: {
      name: 'Mercy Lutheran', place: 'Altar + Mission Field · high church',
      tagline: 'From the altar to the soup line, the same hands.',
      body: 'You see the Lord\'s Supper and love for the neighbor as one movement: Christ gives himself to us, and we give ourselves to the neighbor. You\'d keep the full liturgy and run the food pantry from the basement, and you don\'t see any tension between the two.',
      habitat: 'The church basement after the Divine Service, handing out bread of the other kind.',
      hymn: 'Where Charity and Love Prevail',
      read: 'Matthew Harrison, Christ Have Mercy',
      watch: 'You can\'t fix everyone\'s week by Thursday. Rest is a gift too.',
      forebear: 'Wilhelm Löhe, who founded a deaconess house at Neuendettelsau to care for the sick and the poor.',
      coffee: 'Whatever\'s left in the pot after the food pantry, shared.',
    },
    frontPorch: {
      name: 'Front Porch Lutheran', place: 'Altar + Mission Field · low church',
      tagline: 'Word and Sacrament on Sunday, the neighbors over for supper on Tuesday.',
      body: 'You\'d plant a church around a kitchen table if you could: Word and Sacrament at the center, but simple, close and hospitable. The Sacrament matters to you, and so do the visitors, and you see no conflict: welcome them to your table at home, and to a talk with the pastor before the altar.',
      habitat: 'A home Bible study on a Tuesday night, everyone bringing a chair.',
      hymn: 'Come, Thou Fount of Every Blessing',
      read: 'Harold Senkbeil, The Care of Souls',
      watch: 'Small and warm can quietly become a clique. Keep a chair empty.',
      forebear: 'Paul Gerhardt, who wrote warm hymns for ordinary homes through the Thirty Years\' War.',
      coffee: 'French press on the porch, with enough for the neighbors.',
    },
    decently: {
      name: 'Decently and in Order', place: 'The middle · high church',
      tagline: 'Two services, both on time, and the altar guild has a binder.',
      body: 'You\'re the steady middle of the Missouri Synod: the Divine Service from the hymnal, the church year, solid preaching, a mission offering on the fifth Sunday. Nothing flashy, nothing sloppy. "Let all things be done decently and in order" (1 Corinthians 14:40) could be your family motto.',
      habitat: 'The altar guild room, ironing the fair linen.',
      hymn: 'Now Thank We All Our God',
      read: 'Treasury of Daily Prayer',
      watch: 'Order serves the Gospel; it isn\'t the Gospel. You know that. Gently remind the altar guild.',
      forebear: 'Johannes Bugenhagen, Luther\'s pastor, who wrote church orders for half of northern Germany.',
      coffee: 'Two pots, regular and decaf, labeled.',
    },
    potluck: {
      name: 'Potluck Lutheran', place: 'The middle · low church',
      tagline: 'The church is a family, and the family has a hot dish.',
      body: 'You\'re the heart of the congregation: you know everyone\'s name, who\'s in the hospital, and whose turn it is on the coffee schedule. You believe what the church believes and you\'d rather show it than argue it. Some of the best theology you know happened over Jell-O salad in the fellowship hall.',
      habitat: 'The fellowship hall kitchen, beside the big percolator.',
      hymn: 'Blest Be the Tie That Binds',
      read: 'The church cookbook, 1987 edition (the one with Edna\'s bars)',
      watch: 'Being nice isn\'t always the same as being kind. Sometimes kindness tells a hard truth.',
      forebear: 'Katharina von Bora, who ran the Black Cloister, fed a houseful every day and brewed the beer.',
      coffee: 'Church-basement coffee from the hundred-cup percolator. Weak, hot and eternal.',
    },
    cryptoPapist: {
      name: 'Allegedly Crypto-Papist', place: 'Far toward the Altar',
      tagline: 'Someone at the district office has used the word "Romanizing" about you. Unfairly. Mostly.',
      body: 'Chasuble, chant, incense, Sanctus bells, maybe the Daily Office in Latin on Thursdays. You are completely, confessionally Lutheran and can prove it, which you do fairly often. When someone asks if you\'re thinking of swimming the Tiber, you remind them the Augsburg Confession says we are falsely accused of abolishing the Mass.',
      habitat: 'The sacristy, polishing a thurible nobody else knew the church owned.',
      hymn: 'Ye Watchers and Ye Holy Ones',
      read: 'Arthur Carl Piepkorn\'s essays',
      watch: 'Your congregation may need a year between the first Sanctus bell and the second. Love is patient.',
      forebear: 'Theodor Kliefoth, the Mecklenburg liturgist who wanted the whole historic liturgy back.',
      coffee: 'Espresso. Italian, naturally.',
    },
    doctrinalReview: {
      name: 'Doctrinal Review Committee', place: 'Far toward the Book of Concord',
      tagline: 'You\'ve read the 1932 Brief Statement. For fun. Twice.',
      body: 'Pure doctrine is a matter of eternal life to you, and you take the watchman\'s job seriously. You can spot a Reformed phrase in a praise song at forty paces, and you know which hymns need a footnote. The church needs people who care this much about the truth, and you\'d be the first to say it isn\'t about winning.',
      habitat: 'The church library, checking the new Vacation Bible School curriculum against Pieper.',
      hymn: 'Salvation unto Us Has Come',
      read: 'C. F. W. Walther, The Proper Distinction Between Law and Gospel',
      watch: 'Walther\'s last thesis is that the Gospel must predominate. Check your ratio.',
      forebear: 'Abraham Calov, who wrote twelve volumes of dogmatics and opposed syncretism in every one of them.',
      coffee: 'Black, no sugar, no unionism.',
    },
    purposeDriven: {
      name: 'Purpose-Driven Lutheran', place: 'Far toward the Mission Field',
      tagline: 'Your church sign just says "community" in a lowercase font.',
      body: 'You want everyone in town reached, and you\'ll change whatever isn\'t nailed to the Bible to do it: the name on the sign, the music, the pews, the robes. You\'ve been to the big church-growth conference and you took notes. Your heart for the lost is real, and it\'s right.',
      habitat: 'A Tuesday vision-casting meeting, three whiteboards deep.',
      hymn: 'Shine, Jesus, Shine',
      read: 'Rick Warren, The Purpose Driven Church',
      watch: 'Some of what\'s nailed down is nailed down by the Confessions, not just by habit. The Sacrament isn\'t a program.',
      forebear: 'Johann Hinrich Wichern, who started the Inner Mission to reach the unchurched, and invented the Advent wreath while he was at it.',
      coffee: 'Nitro cold brew from the church café.',
    },
    pietist: {
      name: 'Pietist', place: 'Off the triangle: the warm heart',
      tagline: 'Your prayer list is longer than the church directory.',
      body: 'For you, faith is something lived and felt: daily devotions, a warm heart, prayer with friends, a holy life. Philipp Jakob Spener would have loved your small group. You\'d rather pray with someone than debate them, and you sometimes wonder if the doctrinal arguments are worth all the fuss.',
      habitat: 'A living-room prayer circle on Wednesday, with tea.',
      hymn: 'What a Friend We Have in Jesus',
      read: 'Johann Arndt, True Christianity',
      watch: 'Feelings come and go; the promises don\'t. Your Baptism holds when your heart doesn\'t.',
      forebear: 'Philipp Jakob Spener, whose Pia Desideria asked for small groups and warmer hearts.',
      coffee: 'Decaf, with a devotion and a prayer list.',
    },
    philippist: {
      name: 'Philippist', place: 'Off the triangle: the open hand',
      tagline: 'Melanchthon would have liked you. Flacius, less so.',
      body: 'Like Philipp Melanchthon, you\'re gentle, scholarly and eager to find common ground with other Christians. You\'d sooner build a bridge than defend a wall, and you suspect most church fights are misunderstandings. Missouri sometimes looks at you sideways for it, but you mean well.',
      habitat: 'The joint Thanksgiving Eve service, chatting with the Methodist pastor.',
      hymn: 'In Christ There Is No East or West',
      read: 'Philipp Melanchthon, Loci Communes',
      watch: 'Agreement that skips the hard questions doesn\'t last, and the altar is where a shared confession is shown, not just goodwill. Melanchthon\'s revised Augsburg Confession is why some churches put "Unaltered" in their names.',
      forebear: 'Philipp Melanchthon, of course.',
      coffee: 'A cappuccino with the Methodist pastor.',
    },
  },
};
