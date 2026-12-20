/*
 * 《糟糕，我被 AI 娘包围了！》原创配乐与界面音
 * 在用户手势中调用 Score.unlock()。可提前选择 Score.play('spring')。
 * play 接受 spring、night、error、dawn、deep、claude、gem、dou、gpt、
 * seven 或 off。volume(0..1) 同时控制
 * 音乐和音效。pause(true/false) 暂停或恢复。页面隐藏时会自动暂停。
 * fx 支持 tap、choice、heart、message、save、reveal、page、busy、stamp、
 * cat、whistle、knock、shutter、rain、bell。
 * 所有乐句、乐器和空间响应均在本地生成，无需外部音频、网络或定时下载。
 */
(() => {
  'use strict';

  // 每一行一个小节。每格为八分音符，数字后缀 /n 表示延长到 n 格。
  // 首句的「上行二度、上行四度」也是短信铃声和最后一次交接话筒的动机。
  const pieces = {
    // 《明天见》 F大调，微摇摆。第二遍的副属和弦把旋律带到降B。
    spring: [104, 8, `
Fmaj9    . C5 D5 G5/2 F5 E5 C5
A7/C#    E5/3 C#5 A4/2 . C5
Dm9      . A4 C5 E5/2 D5 C5 A4
Cm7,F13  Bb4/2 G4/2 . G4 A4 Eb5
Bbmaj9   D5/3 C5 Bb4 F4 G4 A4
Am7,D7   C5/2 . E5 Eb5/2 A4/2
Gm9      . D5 Bb4 A4 G4/2 F4/2
C13      E4/3 . . C4 E4 G4
Fmaj9    A4/2 C5 D5 G5/2 F5 E5
A7/C#    A5/3 G5 E5/2 . E5
Dm9      F5/2 E5 D5 A4/2 C5/2
Cm7,F13  Bb4 G4/2 . C5/2 Eb5/2
Bbmaj9   D5 F5/2 D5 C5 Bb4 A4 F4
Bbm6     G4/2 . F4 Ab4/2 G4/2
F/C,D7   A4/2 C5/2 F#4/3 A4
Gm9,C13  G4/3 . . A4 C5 E5
Bbmaj9   F5/4 . D5 F5 A5
Am7      G5/3 E5 C5/3 A4
Gm9,C13  Bb4/2 D5/2 E5 G5/2 F5
Fmaj9    E5/2 C5 A4/3 . C5
Em7b5,A7 Bb4/2 . D5 C#5/2 Bb4 A4
Dm9      C5/2 E5/2 A5/2 G5 F5
G9/B     D5/3 . B4 D5 F5 A5
Gm9,C13  G5/4 E5/2 .
Fmaj9    . C5 D5 G5/2 F5 E5 C5
A7/C#    E5/3 C#5 A4/2 . C5
Dm9      . A4 C5 E5/2 D5 C5 A4
Cm7,F13  Bb4/2 G4/2 . G4 A4 Eb5
Bbmaj9   D5/2 F5/2 C5 A4/2 F4
Am7,D7   E4/2 . A4 F#4/2 D4/2
Gm9,C13  G4/2 D5/2 C5 Bb4 G4 E4
F69,C13  F4/4 . . E4 G4
`],
    // 《未发送》 6/8。上声部空下来的地方留给吉他的泛音。
    night: [72, 6, `
Bm9      . F#4 G4 C#5/3
F#m7/A   . B4 A4 F#4/3
Gmaj9    . D4 E4 A4/2 F#4
D/F#     E4/3 D4/2 .
Em9      G4/3 . F#4 E4
F#7      A#4/3 . G4 F#4
Bm9      D4/4 . E4
Aadd9    C#4/3 .
Gmaj9    B4/3 A4 B4 D5
D/F#     A4/4 . F#4
Em9      G4/2 F#4 B4/2 A4
Asus,A7  E4/4 . A4
Dmaj9    F#4/2 A4 C#5/2 D5
C#7      E#5/3 D5 C#5 B4
F#m9     A4/4 . C#5
Bm9      F#4/4 .
Em9      . G4 A4 D5/3
A13      . C#5 B4 G4/3
Dmaj9    . F#4 G4 C#5/2 A4
B7/D#    F#4/4 . D#4
Em9      E4/3 . F#4 G4
A13      A4/3 . B4 C#5
Dmaj9    E5/3 D5/2 A4
F#7      C#5/3 . B4 A#4
Bm9      . F#4 G4 C#5/3
F#m7/A   . B4 A4 F#4/3
Gmaj9    . D4 E4 A4/2 F#4
D/F#     E4/3 D4/2 .
Em9      G4/2 B4 D5/2 C#5
F#7      A#4/2 F#4 C#4/3
Bm9      D4/4 .
F#sus    .
`],
    // 《自动选择》 5/4。倒数在第五拍多等一下，底音一直犹豫是否解决。
    error: [86, 10, `
Fm9      . . C5/2 D5/2 Gb5/3
Dbmaj9   . F5/2 C5/3
Bbm9     . . . . Ab4/2 C5/3
C7b9     Db5/3 . C5/2
Fm9      . . C5/2 D5/2 Gb5/3
Dbmaj9   . F5/2 C5/3 Ab4/2
Bbm9     F4/2 . . Gb4 Ab4 C5/4
C7b9     G4/4 . . . . E4/2
Abmaj9   . . Bb4/2 C5/2 G5/3
Ebm9     . Gb5/2 Db5/3 Bb4/2
Dbmaj9   . . F4/2 G4/2 C5/2 Ab4/2
C7b9     G4/3 . . . E4/3
Fm9      F4/4 . C5/2 D5/2
Gbmaj7   Gb5/2 . F5/2 . Bb4/3
C7sus    G4/4
C7b9     .
`],
    // 《轮到我了》 降B大调。尾句把前两首歌的旋律接在了一起。
    dawn: [78, 8, `
Bbmaj9   . F4 G4 C5/3 Bb4 A4
F/A      G4/3 F4/3 . C4
Gm9      D4/2 F4 G4 A4/2 Bb4/2
Dm7/F    F4/5 . D4 F4
Ebmaj9   G4/3 Bb4 D5/2 C5/2
Bb/D     A4/2 F4/2 D4/3 .
Cm9      Eb4/2 G4/2 Bb4/3 A4
Fsus,F7  F4/4 . C4 F4 A4
Bbmaj9   D5/3 C5 Bb4/2 F4/2
A7       G4/2 A4 C#5 E5/3 C#5
Dm9      D5/2 C5 A4 F4/2 A4/2
G7/B     B4/3 D5 G5/3 F5
Cm9      Eb5/3 D5 C5/2 G4/2
F13      A4/2 . G4 F4/3 C5
Bbmaj9   D5/4 . Bb4 D5 F5
Fm7,Bb7  Eb5/4 D5/2 Ab4/2
Ebmaj9   G4/2 Bb4 D5 F5/3 D5
Ebm6     Gb5/3 F5 Eb5/2 Bb4/2
Dm9      A4/2 C5/2 F5/2 E5 D5
Gm9      C5/2 Bb4/3 . D5 F5
Cm9      G5/3 F5 Eb5 D5 C5 Bb4
Bb/D     A4/3 Bb4 D5/2 F5/2
Ebmaj9   F5/3 D5 Bb4/2 G4/2
Fsus,F7  C5/4 A4/2 .
Bbmaj9   . F4 G4 C5/3 Bb4 A4
F/A      G4/3 F4/3 . C4
Gm9      D4 F4/2 G4 A4/3 Bb4
Dm7/F    F4/4 . D4 F4 A4
Ebmaj9   Bb4/3 G4 D5/2 C5/2
Ebm6     Gb4/3 F4 Eb4/2 C4/2
Bb/F,F7  D4/2 F4 G4 C5/3 A4
Bb69     Bb4/6
`],
    // DeepSeek《鲸鱼又游了一圈》6/8。长笛先下潜，隔两拍由玻璃琴接住。
    deep: [63, 6, `
Gmaj9    D5/2 B4 A4/2 G4
D/F#     F#4/3 . A4 B4
Em9      E5/2 D5 B4/2 G4
Bm7      F#4/4 . D4
Cmaj9    E4 G4 B4 D5/2 C5
G/B      B4/3 A4 G4 D4
Am9      E4/2 G4 B4/2 A4
D9       F#4/3 . A4 C5
Gmaj9    D5/2 B4 A4/2 G4
B7/D#    F#4/2 A4 B4/2 D#5
Em9      E5/2 D5 B4/2 G4
Am9      A4/3 E4/2 .
Cmaj9    G4 A4 B4 D5 E5 G5
Bm7      F#5/2 D5 A4/3
Am9,D9   C5/2 E5 D5/2 C5
G69      B4/5 D5
Amaj9    C#5/3 . B4 A4
E/G#     B4/2 G#4 E4/3
F#m9     A4 B4 C#5 E5/2 F#5
Emaj9    D#5/3 B4/3
Cmaj9    E5/3 . D5 C5
G/B      B4/2 D5 G4/3
Am9      A4/2 B4 C5/2 E5
D9       A4/4 . C5
Gmaj9    D5/2 B4 A4/2 G4
D/F#     F#4/3 . A4 B4
Em9      E5/2 D5 B4/2 G4
Bm7      F#4/3 . D4 F#4
Cmaj9    G4/2 E5 D5/2 B4
Cm9      Eb5/3 C5/2 G4
G/B,D9   B4/2 A4 F#4/2 E4
G69      G4/5
`],
    // Claude《逗号留到明天》3/4。第二拍稍早，第三拍稍迟，句末空一小拍。
    claude: [92, 6, `
Am9      E5/2 E5 . C5 B4
Dm9      A4/3 F4 A4 C5
G13      B4/2 B4 . G4 F4
Cmaj9    E4/4 . G4
Fmaj9    A4 E5/2 D5 C5 A4
Bm7b5    F4/2 A4/2 D5/2
E7       G#4/3 B4 A4 G#4
Am9      A4/4 E4 A4
Am9      E5/2 E5 . C5 B4
Dm9      F5/3 E5 D5 C5
G13      B4/2 B4 . G4 F4
Cmaj9    E4/3 G4 C5 E5
Fmaj9    A5/2 G5 F5 E5 C5
Fm9      Ab4/2 C5/2 G4/2
Em7,A7   B4/2 G4 A4 G4 E4
Dm9,G13  F4/3 G4/2 B4
Cmaj9    C5/3 E5 G5 E5
G/B      D5/3 G4 B4 D5
Am9      C5 B4 A4 E5/2 D5
E/G#     B4/4 . B4
Fmaj9    C5/2 A4 G4 F4 E4
Dm9      F4/3 A4 C5 D5
Bm7b5    F5/2 D5/2 B4/2
E7       G#4/4 .
Am9      E5/2 E5 . C5 B4
Dm9      A4/3 F4 A4 C5
G13      B4/2 B4 . G4 F4
Cmaj9    E4/4 . D4
Fmaj9    C4 E4 A4 C5/2 A4
Bm7b5    D5/3 C5 B4 A4
E7       B4/2 E4/2 G#4/2
Am9      A4/5
`],
    // Gemini《差一个角》7/8。三、二、二。两边的木琴总有一边抢先半拍。
    gem: [118, 7, `
Amaj9    A4 C#5 . E5/2 B4 C#5
E/G#     G#4 B4 . E5 . D#5/2
F#m9     C#5 A4 . C#5/2 E5 F#5
Emaj9    B4/2 . G#4 B4 . E4
Dmaj9    F#4 A4 . E5 D5 . A4
C#m7     G#4 B4 . E5 C#5 . G#4
Bm9      F#4/2 G#4 A4 B4 D5 F#5
E9       E5/3 B4/2 . G#4
Amaj9    A4 C#5 . E5/2 B4 C#5
C#7      B4 G#4 . E#5 . C#5/2
F#m9     E5 C#5 . A4/2 B4 C#5
Em9      D5/2 . B4 G4 . A4
Dmaj9    F#4 E5 . D5/2 A4 B4
Dm9      F4 E5 . D5/2 A4 C5
Aadd9    B4 C#5 . E5 D5 C#5 B4
E9       G#4/3 E4/2 . B4
F#m9     A4/3 C#5/2 E5/2
C#m7     G#5/2 F#5 E5/2 C#5/2
Dmaj9    F#5/3 E5 D5 A4/2
Aadd9    C#5/2 B4 A4/3 .
Bm9      D5/2 C#5 A4/2 F#4/2
C#m7     B4/2 G#4 E4/2 B4/2
Dmaj9    A4 B4 C#5 D5/2 F#5/2
E9       E5/3 . B4 . G#4
Amaj9    A4 C#5 . E5/2 B4 C#5
E/G#     G#4 B4 . E5 . D#5/2
F#m9     C#5 A4 . C#5/2 E5 F#5
Emaj9    B4/2 . G#4 B4 . E4
Dmaj9    F#4 A4 . E5 D5 . F#5
Dm9      F5 D5 . A4/2 E5 D5
E9       B4 G#4 . B4/2 C#5 B4
Amaj9    A4/3 E5/2 .
`],
    // 豆奶龙《夜班加两勺糖》4/4。后半拍往后靠，单簧管和电钢琴轮流插话。
    dou: [81, 8, `
Eb69     . G4 Bb4 . C5/2 Bb4 G4
Cm9      Eb4/2 . G4 . Bb4 G4 Eb4
Fm9      F4/2 . Ab4 C5 . Ab4 F4
Bb13     D4/3 . . F4 G4 Gb4
Eb69     . G4 Bb4 . C5/2 Bb4 G4
C7b9     E4/2 . G4 Bb4/2 . E4
Fm9      F4 . G4 Ab4 . C5 Bb4 Ab4
Bb13     G4/3 F4/3 . D4
Abmaj9   Eb4/2 C4 . Eb4/2 G4/2
Abm6     Gb4/3 . Ab4 Cb5 . Ab4
Gm9      F4/3 D4 G4/2 . Bb4
Cm9      C5/2 Bb4 G4 Eb4/3 .
F9       . A4 G4 F4 C4/2 . Eb4
Fm9      Ab4/3 G4 F4 . Ab4 C5
Bb13     D5/2 C5 Bb4 G4/3 F4
Bb7      D4/4 . . Eb4 F4
Eb69     . G4 Bb4 . C5/2 Bb4 G4
Cm9      Eb4/2 . G4 . Bb4 G4 Eb4
Fm9      F4/2 . Ab4 C5 . Ab4 F4
Bb13     D4/3 . . F4 G4 Gb4
Gm9      . G4 Bb4 . D5/2 C5 Bb4
C7b9     E4/2 . G4 Bb4/2 . E4
Fm9,Bb13 F4/2 Ab4 C5 D5 Bb4 . G4
Eb69     Eb4/3 . Bb3/2 .
`],
    // GPT《月亮留白》4/4。八音盒问一句，低一个八度的琴声迟迟才来。
    gpt: [66, 8, `
Bm9      F#5/4 . . D5 C#5
Gmaj9    B4/5 . F#4 A4
Dmaj9    E5/4 . . C#5 A4
Aadd9    B4/6 .
Em9      G4/3 . B4/3 .
Bm7      D5/3 C#5 B4/2 F#4/2
Gmaj9    A4/2 D5/2 F#5/3 E5
F#sus    C#5/5 .
Dmaj9    A4 D5/3 F#5/3 E5
Aadd9    C#5/2 . B4 A4/2 E4/2
Gmaj9    G4 B4/3 D5/3 F#5
Bm9      C#5/4 B4/3 A4
Em9      E4/2 G4/2 B4 D5/3
Gmaj9    F#5/3 E5 D5/2 A4/2
C#7      B4/4 . G#4 E#4/2
F#7      A#4/5 . C#5/2
Bm9      F#5/4 . . D5 C#5
Gmaj9    B4/5 . F#4 A4
Dmaj9    E5/4 . . C#5 A4
Aadd9    B4/5 . C#5 E5
Em9      G5/3 F#5 E5/3 B4
F#sus    C#5/4 . . F#4 A#4
Bm9      B4/2 D5/2 F#5/3 C#5
Bm7      B4/5
`],
    // 赛文《试音，一二三》4/4。开播的三声试音，跑道上的脚步，最后交给全班。
    seven: [118, 8, `
Dmaj9    D4 . D4 . A4/3 F#4
Gmaj9    G4/2 B4/2 D5/3 A4
Bm9      B4/3 F#4 D4 F#4 B4 D5
Asus,A7  E5/4 C#5/2 A4/2
Dmaj9    D4 . D4 . A4/3 F#4
Gmaj9    G4 B4/2 A4 G4/2 D4/2
Em9      E4/2 G4/2 B4/3 A4
A13      C#5/4 . A4 B4 C#5
Dmaj9    D5/2 D5/2 A5/3 F#5
Aadd9    E5/3 C#5 B4/2 A4/2
Bm9      B4/2 D5/2 F#5/2 E5 D5
F#m9     C#5/4 A4/3 F#4
Gmaj9    G4/2 B4/2 E5/3 D5
D/F#     A4/3 F#4 D4/2 A4/2
Em9      B4 A4 G4/2 B4/2 E5/2
A13      C#5/5 . B4 A4
Bm9      F#4/3 B4 D5/2 C#5 B4
F#m9     A4/2 C#5/2 F#5/2 E5 C#5
Gmaj9    D5/2 . B4 A4/2 G4/2
Dmaj9    F#4/4 . D4 E4 F#4
Em9      G4/3 B4 E5/2 D5 B4
Bm7      F#4/2 . A4 B4/2 C#5/2
Gmaj9    D5/3 G5 F#5/2 D5/2
Asus,A7  E5/4 . A4 B4 C#5
Dmaj9    D5 . D5 . A5/3 F#5
Gmaj9    G5/2 E5/2 D5/3 A4
Bm9      B4/3 F#4 D4 F#4 B4 D5
Asus,A7  E5/4 C#5/2 A4/2
Gmaj9    B4/2 D5/2 G5/3 D5
D/F#     A4/2 F#4/2 D4/2 A4/2
Em9,A13  B4/2 G4 B4 C#5/2 E5/2
D69      D5/5 . A4/2
`]
  };

  // 每个和弦包括低音、低音回应及四声部。按演奏位置安排转位。
  const harmony = {
    Fmaj9:'F2 C3 A3 C4 E4 G4', 'A7/C#':'C#2 E2 G3 A3 C#4 E4',
    Dm9:'D2 A2 F3 A3 C4 E4', Cm7:'C2 G2 G3 Bb3 C4 Eb4', F13:'F2 C3 A3 C4 D4 Eb4',
    Bbmaj9:'Bb1 F2 A3 C4 D4 F4', Am7:'A1 E2 G3 A3 C4 E4', D7:'D2 A2 F#3 A3 C4 Eb4',
    Gm9:'G2 D3 Bb3 D4 F4 A4', C13:'C2 G2 Bb3 D4 E4 A4', Bbm6:'Bb1 F2 G3 Bb3 Db4 F4',
    'F/C':'C2 C3 A3 C4 F4 G4', Em7b5:'E2 Bb2 G3 Bb3 D4 E4', A7:'A1 E2 G3 A3 C#4 E4',
    'G9/B':'B1 G2 G3 B3 D4 F4', F69:'F2 C3 A3 C4 D4 G4',
    Bm9:'B1 F#2 A3 C#4 D4 F#4', 'F#m7/A':'A1 F#2 A3 C#4 E4 F#4', Gmaj9:'G2 D3 B3 D4 F#4 A4',
    'D/F#':'F#2 A2 A3 D4 E4 F#4', Em9:'E2 B2 G3 B3 D4 F#4', 'F#7':'F#2 C#3 A#3 C#4 E4 F#4',
    Aadd9:'A2 E3 A3 B3 C#4 E4', Asus:'A2 E3 A3 B3 D4 E4', Dmaj9:'D2 A2 A3 C#4 E4 F#4',
    'C#7':'C#2 G#2 G#3 B3 E#4 G#4', 'F#m9':'F#2 C#3 A3 C#4 E4 G#4',
    A13:'A2 E3 G3 B3 C#4 F#4', 'B7/D#':'D#2 B2 A3 B3 D#4 F#4', 'F#sus':'F#2 C#3 B3 C#4 E4 F#4',
    Fm9:'F2 C3 Ab3 C4 Eb4 G4', Dbmaj9:'Db2 Ab2 Ab3 C4 Eb4 F4', Bbm9:'Bb1 F2 Ab3 C4 Db4 F4',
    C7b9:'C2 G2 G3 Bb3 Db4 E4', Abmaj9:'Ab1 Eb2 G3 Bb3 C4 Eb4', Ebm9:'Eb2 Bb2 Gb3 Bb3 Db4 F4',
    Gbmaj7:'Gb2 Db3 Bb3 Db4 F4 Gb4', C7sus:'C2 G2 G3 Bb3 C4 F4',
    'F/A':'A1 F2 A3 C4 F4 G4', 'Dm7/F':'F2 A2 A3 C4 D4 F4', Ebmaj9:'Eb2 Bb2 G3 Bb3 D4 F4',
    'Bb/D':'D2 Bb2 F3 Bb3 C4 D4', Cm9:'C2 G2 G3 Bb3 D4 Eb4', Fsus:'F2 C3 Bb3 C4 Eb4 F4',
    F7:'F2 C3 A3 C4 Eb4 F4', 'G7/B':'B1 G2 G3 B3 D4 F4', Fm7:'F2 C3 Ab3 C4 Eb4 F4',
    Bb7:'Bb1 F2 Ab3 Bb3 D4 F4', Ebm6:'Eb2 Bb2 Gb3 Bb3 C4 Eb4', 'Bb/F':'F2 Bb2 F3 Bb3 C4 D4',
    Bb69:'Bb1 F2 G3 Bb3 C4 D4',
    Bm7:'B1 F#2 A3 B3 D4 F#4', Cmaj9:'C2 G2 B3 D4 E4 G4', 'G/B':'B1 G2 G3 B3 D4 G4',
    Am9:'A1 E2 G3 B3 C4 E4', D9:'D2 A2 F#3 C4 D4 E4', G69:'G2 D3 B3 D4 E4 A4',
    Amaj9:'A2 E3 G#3 B3 C#4 E4', 'E/G#':'G#2 E3 G#3 B3 E4 G#4', Emaj9:'E2 B2 G#3 B3 D#4 F#4',
    G13:'G2 D3 B3 E4 F4 A4', Bm7b5:'B1 F2 A3 B3 D4 F4', E7:'E2 B2 G#3 B3 D4 E4',
    Em7:'E2 B2 G3 B3 D4 E4', 'C#m7':'C#2 G#2 G#3 B3 C#4 E4', E9:'E2 B2 G#3 B3 D4 F#4',
    Eb69:'Eb2 Bb2 G3 Bb3 C4 F4', Bb13:'Bb1 F2 Ab3 C4 D4 G4', Abm6:'Ab1 Eb2 Gb3 Cb4 Eb4 F4',
    F9:'F2 C3 A3 C4 Eb4 G4', D69:'D2 A2 F#3 A3 B3 E4'
  };
  function pitch(s) {
    return 12 * (Number(s.slice(-1)) + 1) + {C:0,D:2,E:4,F:5,G:7,A:9,B:11}[s[0]]
      + (s[1] === '#' ? 1 : s[1] === 'b' ? -1 : 0);
  }
  for (const k in harmony) harmony[k] = harmony[k].split(' ').map(pitch);
  function random(seed) {
    return () => ((seed = Math.imul(1664525, seed) + 1013904223 | 0) >>> 0) / 4294967296;
  }

  // 十首按整段立体声渲染结果匹配响度，保留每个乐句的强弱起伏。
  const trim = {
    spring:.821, night:1.062, error:1.21, dawn:.953, deep:.978,
    claude:.936, gem:.91, dou:1.06, gpt:1.196, seven:.812
  };
  function arrange(key) {
    const [bpm, beats, rows] = pieces[key];
    const step = 60 / bpm / (key === 'night' || key === 'deep' ? 3 : 2);
    const swing = key==='spring' ? .104 : key==='dou' ? .218 : 0;
    const events = [], rng = random(7717);
    let start = 0;
    rows.trim().split('\n').forEach((row, bar) => {
      const [changes,...melody] = row.trim().split(/\s+/);
      const chords = changes.split(',').map(n => harmony[n]);
      const chapter = bar >> 3, b = bar % 8;
      const rubato = key === 'dawn' ? [1,.98,.97,1.03,.98,.99,1,bar===31?1.24:1.09][b]
        : key==='claude' ? [1,.972,.97,1.048,1,.964,.974,1.072][b] : 1;
      const tick = step * rubato;
      const at = i => start + tick * (i + (i%2===1 ? swing : 0)
        + (key==='claude' ? (i===2 ? -.054 : i===4 ? .047 : 0) : 0));
      const phrasing = [.93,.97,1,.94,1.015,1.035,.98,.90][b];
      const note = (i, voice, midi, span, amp, pan = 0, delay = 0) => {
        const t = Math.max(0, at(i) + delay + (rng()-.5) * .015);
        events.push([t,voice,midi,tick*span,amp*trim[key]*phrasing*(.94+.12*rng()),pan]);
      };
      const roll = (i, c, which, voice, len, amp, pan, gap=.016) =>
        which.forEach((n,j) => note(i,voice,c[n],len,amp,pan+j*.06,gap*j));
      let pos = 0;
      for (const item of melody) {
        const [p, count] = item.split('/');
        const len = Number(count || 1);
        if (p !== '.') {
          const m = pitch(p);
          const volume = (pos%2 ? .93 : 1) * (len>2 ? 1.05 : .96);
          const pan = (m-69)*.013;
          if (key==='spring') {
            note(pos,chapter===2?'piano':'tine',m,len*.91,.207*volume,pan);
            if (chapter===3 && len>=2) note(pos,'glass',m+12,len+1,.047,-.36,.027);
          } else if (key==='night') {
            note(pos,'tine',m,len*1.15,.155*volume,-.09+pan,.028);
            if (chapter===1 && len>=3) note(pos,'nylon',m,len,.071,.4);
          } else if (key==='error') {
            note(pos,'felt',m,len*.87,.126*volume,-.17);
            if (len>=2) note(pos,'glass',m+12,len*1.4,.045,.42,.124);
          } else if (key==='deep') {
            note(pos,chapter===2?'tine':'flute',m,len*.91,.152*volume,pan-.09,.012);
            if (len>=2 && pos<3) note(pos+2,'glass',m,2.7,.051,.41,.04);
            if (chapter===3 && len>1) note(pos,'felt',m-12,len,.061,-.29);
          } else if (key==='claude') {
            note(pos,chapter===2?'reed':'piano',m,len*.92,.172*volume,pan);
            if (chapter===1 && len>=2) note(pos,'reed',m-12,len*.87,.072,.33,.026);
            if (chapter===3 && len>=3) note(pos+2,'felt',m-12,2,.068,.34);
          } else if (key==='gem') {
            const side = pos<3 ? -.25 : .22;
            note(pos,chapter===2?'tine':'mallet',m,len*1.06,.192*volume,side);
            if (chapter!==2 && (pos===0 || pos===3)) note(pos,'nylon',m-12,.79,.098,-side,.012);
            if (chapter===3 && pos===3) note(pos+.5,'glass',m+12,1.18,.045,-.46);
          } else if (key==='dou') {
            const answer = (bar%2===1)!==(chapter===1);
            note(pos,answer?'tine':'reed',m,len*.83,.166*volume,answer ? .19 : -.11,.028);
            if (chapter===2 && len>=2) note(pos,'nylon',m,len,.055,.36,.043);
          } else if (key==='gpt') {
            note(pos,chapter===1?'felt':'box',m,len*1.32,.16*volume,pan+.16,.018);
            if (len>=3) note(pos+2.5,'felt',m-12,len*.87,.082,-.31);
            if (chapter===2 && len>=2) note(pos,'flute',m-12,len*.92,.059,-.16,.075);
          } else if (key==='seven') {
            const brass=chapter===0 || chapter===3;
            note(pos,brass?'horn':chapter===1?'piano':'nylon',m,len*.92,volume*(brass ? .14 : .188),pan);
            if (chapter===1 || chapter===3) note(pos,brass?'piano':'horn',m-12,len*.85,.076,-.17,.011);
          } else {
            note(pos,'piano',m,len*1.12,.195*volume,pan,.02);
            if (chapter===2) note(pos,'tine',m-12,len*.89,.064,-.28);
            if (chapter===3 && len>=3) note(pos,'glass',m+12,len,.041,.4,.04);
          }
        }
        pos += len;
      }
      const c = chords[0], d = chords[1] || c, split = chords.length > 1;
      if (key==='spring') {
        const sparse = bar < 4 || bar===23 || bar===31;
        note(0,'bass',c[0],3.45,.186,-.06);
        if (!sparse || split) note(4,'bass',split?d[0]:c[1],b%2?2.46:3.13,.139,.035);
        if (!sparse && b%2) note(7,'bass',d[0]+12,.83,.092);
        roll(0,c,[2,3,4],'nylon',1.9,.079,-.49);
        roll(3,c,[4,5],'nylon',.86,.065,-.48);
        roll(split?4:5,d,[2,3,5],'nylon',1.85,.067,-.49);
        if (bar%2===0 || split) note(6,'nylon',d[4],1.6,.058,-.3);
        if (chapter>0) {
          roll(1,c,[2,4],'felt',2.2,.052,.26);
          roll(5,d,[3,5],'felt',2.2,.052,.3);
        }
        if (chapter===2) roll(0,c,[3,4],'air',split?3.6:7.3,.058,.16);
        if (!sparse) {
          for (let i=0;i<8;i++) note(i,'brush',60+(i%2?1:-2),.57,i%2 ? .021 : .032,.42);
          note(2,'rim',60,.7,.057,.22);
          note(6,'rim',59,.7,.045,.22);
          note(0,'thump',60,.86,.106);
          if (b%2===0) note(5,'thump',59,.78,.07);
        }
      } else if (key==='night') {
        const pattern = b%2 ? [0,3,4,5,3,2] : [0,2,3,5,4,3];
        pattern.forEach((v,i)=>{
          const h = i>=3?d:c;
          const m = i===3 && split ? h[0]+12 : h[v]+(i===0?12:0);
          if (bar!==31 || i<3) note(i,'nylon',m,3.12,i===0 ? .114 : i===3 ? .083 : .063,.21+i*.029);
        });
        note(0,'bass',c[0],5.35,.126,-.08);
        if (chapter===1 || chapter===2 || bar%4===0) roll(0,c,[2,4],'air',split?3:5.35,.084,-.48);
        if (b%4===3) note(4,'glass',d[4]+12,2.5,.044,-.53,.034);
      } else if (key==='error') {
        note(0,'bass',c[0],6,.164);
        roll(0,c,[1,2,4],'air',bar===15?4.1:9.55,.092,-.21,.078);
        for (let i=0;i<10;i+=2) {
          if (bar===15 && i>0) break;
          note(i,'rim',44+i%3,.53,.033,i%4 ? .41 : -.41);
          if (i===0 || i===6) {
            note(i,'thump',55,1,.146);
            note(i+.58,'thump',53,.9,.087);
          }
          if (b<6) note(i+1,'felt',c[[2,3,4,3,5][i/2]],.72,.049,.27);
        }
        if (chapter===1 && b<6) note(4,'air',c[4]+12,4.9,.055,.51);
      } else if (key==='deep') {
        note(0,'bass',c[0],split?2.98:5.31,.139,-.08);
        if (split) note(3,'bass',d[0],2.8,.115);
        const wave = b%2 ? [1,2,4,5,3,2] : [1,3,5,4,3,1];
        wave.forEach((n,i)=>{
          const chord=i<3?c:d;
          if (bar!==31 || i<4) note(i,'tine',chord[n],3.04,i%3===0 ? .093 : .067,i<3?-.4+i*.17:.45-i*.09);
        });
        if (chapter===1 || chapter===2) roll(0,c,[2,4],'air',split?3:5.28,.063,.18,.08);
        if (b===3 || b===7) note(4,'glass',d[4]+12,2.25,.041,.52,.035);
      } else if (key==='claude') {
        note(0,'felt',c[0]+(c[0]<37?12:0),2.96,.162,-.17);
        roll(2,c,[2,3,5],'felt',1.29,.079,-.23,.009);
        if (split) note(3,'bass',d[0],2.6,.107);
        if (bar!==31) roll(4,d,[2,4],'piano',1.08,.068,-.22,.012);
        if (chapter===1 || chapter===2) {
          note(0,'nylon',c[1],2.4,.081,.33);
          if (b%2===0) note(5,'nylon',d[3],1.31,.069,.35);
        }
        if (b%4===3 && bar!==31) note(2,'reed',c[2],2.72,.065,.33);
      } else if (key==='gem') {
        note(0,'bass',c[0],2.45,.162);
        note(3,'bass',c[1],1.22,.102);
        if (bar%2) note(5,'bass',c[0]+12,1.11,.073);
        roll(1,c,[2,4],'nylon',.86,.075,.26,.012);
        roll(5,c,[3,5],'nylon',1.17,.065,-.42);
        if (chapter===2) roll(0,c,[2,4],'air',6,.076,-.29);
        else {
          note(0,'thump',66,.59,.088);
          note(3,'rim',63,.58,.054,.18);
          note(5,'brush',61,.58,.056,-.24);
          if (chapter>0 && bar!==31) note(6,'mallet',c[3],1,.065,-.42);
        }
      } else if (key==='dou') {
        note(0,'bass',c[0],2.9,.158,-.08);
        note(3,'bass',c[1],.78,.095,.04);
        note(4,'bass',split?d[0]:d[0]+12,2.42,.134,-.08);
        if (b%2) note(7,'bass',d[1],.57,.085);
        roll(1,c,[2,3,5],'nylon',1.18,.08,-.48,.01);
        roll(4,d,[2,4,5],'tine',2.05,.066,.32);
        if (b%2===0) roll(6,d,[2,4],'nylon',.86,.072,-.38);
        if (bar!==23) {
          note(0,'thump',60,.71,.106);
          note(5,'thump',57,.62,.081);
          for (const i of [2,6]) {
            note(i,'rim',55,.64,.062,.12,.021);
            note(i,'paper',72,.38,.063,.3,.018);
          }
          [0,2,3,4,6,7].forEach(i=>note(i,'brush',58,.65,i%2 ? .028 : .04,.43));
        }
      } else if (key==='gpt') {
        note(0,'felt',c[0]+12,6.2,.137,-.26);
        roll(0,c,[1,2,4],'air',7.15,.087,.01,.179);
        note(1.5,'tine',c[3],3.81,.071,.37);
        note(4,'felt',c[1],3.34,.101,-.31);
        if (b!==7) note(5.5,'tine',c[5],2.74,.068,.4);
        if (chapter===1) {
          note(0,'bass',c[0],5.3,.107);
          note(6,'box',c[4]+12,2,.054,-.44);
        }
      } else if (key==='seven') {
        note(0,'bass',c[0],3.3,.149);
        note(4,'bass',split?d[0]:c[1],2.61,.119);
        roll(0,c,[2,4],'piano',2.76,.067,-.33);
        roll(3,c,[3,5],'nylon',.91,.068,.31,.008);
        roll(4,d,[2,3,5],'nylon',2.31,.062,.32,.009);
        if (b%2===0) roll(7,d,[2,4],'nylon',.69,.054,.32);
        if (chapter===2) roll(0,c,[2,4],'air',split?3:6.86,.075,.24);
        else if (bar!==31) {
          note(0,'thump',59,.68,.125); note(4,'thump',61,.66,.103);
          for (const i of [2,6]) {
            note(i,'rim',54,.7,.065,.14);
            note(i,'brush',60,.67,.057,.33);
          }
          if (chapter>0) for (const i of [1,3,5,7]) note(i,'brush',63,.5,.033,-.36);
        }
      } else {
        note(0,'piano',c[0]+(c[0]<35?12:0),5.8,.138,-.24);
        note(1,'piano',c[1]+(c[1]<40?12:0),3.7,.104,-.18);
        roll(2,c,[2,4],'piano',2.37,.083,-.29,.035);
        if (split) note(4,'piano',d[0]+12,3.8,.109,-.2);
        else if (bar!==31) note(4,'piano',d[3],2.75,.089,-.25);
        if (bar!==31) {
          note(5,'piano',d[4],2.55,.064,-.18);
          note(6,'piano',d[b%2?3:2],1.96,.061,-.22);
          if (b%2===0) note(7,'piano',d[1]+12,1.23,.059,-.19);
        }
        if (bar>=8 && bar<28) {
          note(0,'bass',c[0],split?3.9:7.34,c[0]<35 ? .111 : .084,0,.023);
          roll(0,c,[2,4],'air',split?3.67:7.64,.078,.26,.076);
          if (split) roll(4,d,[2,4],'air',3.7,.062,.3);
        }
        if (chapter===2) roll(3,c,[4,5],'nylon',1.95,.052,.38);
      }
      start += tick * beats;
    });
    return {events: events.sort((a,b)=>a[0]-b[0]), length:start};
  }

  // 采样音色由衰减谐振器叠加。每四个半音共享一份短采样。
  // [起音、松键、时长、各分音的频率倍数/强度/衰减常数]
  const tones = {
    flute:[.06,.147,3.2, [
      [1,.829,2.87],[2.001,.156,1.32],[3.004,.062,.74],[4.008,.025,.41]]],
    reed:[.037,.122,2.7, [
      [1,.742,2.15],[2,.057,.78],[3,.296,1.14],[5,.085,.42],[7,.043,.21]]],
    horn:[.056,.17,3, [
      [1,.631,1.51],[2,.364,1.78],[2.993,.26,1.09],[4,.13,.82],[5.002,.07,.48],[6,.034,.29]]],
    mallet:[.004,.092,1.8, [
      [1,.832,.366],[1.005,.149,.21],[3.96,.211,.073],[9.12,.084,.029],[2.006,.074,.18]]],
    box:[.006,.48,4.46, [
      [1,.732,1.12],[1.004,.183,.73],[2.013,.126,.55],[2.92,.088,.34],[5.44,.046,.077]]],
    tine: [.008,.18,5, [
      [1,.60,1.18],[1.002,.29,.85],[2.001,.216,.42],[3.003,.126,.29],
      [4.01,.051,.16],[5.04,.05,.096],[7.08,.027,.062],[11.1,.012,.028]]],
    piano: [.005,.26,6, [
      [1,.49,1.53],[.9986,.285,1.34],[1.002,.144,1.22],[2.001,.23,.64],
      [2.004,.095,.83],[3.004,.147,.73],[4.009,.061,.43],[5.024,.048,.25],
      [6.035,.05,.158],[7.07,.024,.12],[9.14,.023,.05],[11.2,.027,.024]]],
    felt: [.012,.26,4, [
      [1,.75,1.06],[.997,.27,1.03],[2.005,.15,.44],[3.022,.049,.17],[5.03,.026,.085]]],
    nylon: [.003,.125,3.8, [
      [1,.87,.54],[2,.36,.42],[2.998,.175,.34],[4.006,.087,.17],
      [5,.036,.18],[6.013,.061,.1],[7.03,.059,.07],[9.05,.047,.055],[11.05,.025,.037]]],
    bass: [.012,.135,4, [
      [1,.925,.95],[2,.325,.51],[3,.158,.35],[4,.084,.22],[5,.053,.13],[8,.027,.04]]],
    air: [.51,.69,6.5, [
      [.993,.26,3.54],[1,.325,3.96],[1.004,.283,3.35],[2.011,.101,2.56],
      [1.991,.172,2.75],[2.996,.054,2.84],[4.017,.028,2.25]]],
    glass: [.009,.34,3.5, [
      [1,.8,.77],[1.003,.175,.66],[2.008,.135,.34],[3.97,.111,.134],[6.89,.038,.048]]]
  };
  const rate = 24000, bank = new Map(), scores = new Map();
  const lengths = {paper:.38, mew:.63, whistle:.44, rain:2.85, bell:2.19};
  let ctx, mix, master, active, interval, sleepTimer;
  let wanted = 'off', volume = .55, paused = false, hidden = document.hidden;

  function sample(name, root) {
    const id = name+root;
    if (bank.has(id)) {
      const hit=bank.get(id);
      bank.delete(id);
      bank.set(id,hit);
      return hit;
    }
    const tone = tones[name];
    const secs = tone ? tone[2] : lengths[name] || .27;
    const buffer = ctx.createBuffer(1, Math.floor(rate*secs), rate);
    const out = buffer.getChannelData(0), rand = random(root*1043);
    const hz = 440 * Math.pow(2,(root-69)/12);
    // 用二阶递推合成指数衰减的正弦波，避免对每个声部逐样本求三角函数。
    const ring = (f, level, tau) => {
      if (f > 9300) return;
      const phase = 2*Math.PI*f/rate;
      const r = Math.exp(-1/(rate*tau));
      const a = 2*Math.cos(phase)*r, b = r*r;
      const n = Math.min(out.length, Math.ceil(8*tau*rate));
      let v1 = 0, v2 = -level*Math.sin(phase)/r;
      for (let i=0; i<n; i++) {
        const next = a*v1 - b*v2;
        out[i] += next;
        v2 = v1; v1 = next;
      }
    };
    const noise = (amount, tau, brightness, lowCut) => {
      let a = 0, b = 0;
      const r = Math.exp(-1/(rate*tau));
      const n = Math.min(out.length, Math.ceil(7*tau*rate));
      for (let i=0; i<n; i++) {
        a += brightness*(rand()*2-1-a); b += lowCut*(a-b);
        out[i] += (a-b)*amount;
        amount *= r;
      }
    };
    if (tone) {
      const decay = Math.max(.65,Math.min(1.48,Math.pow(2,(60-root)/48)));
      for (const [k,g,t] of tone[3]) ring(hz*k,g,t*decay);
      if (name==='nylon') noise(.125,.025,.41,.17);
      if (name==='flute') noise(.095,.59,.42,.18);
      if (name==='horn' || name==='reed') noise(.049,.23,.37,.11);
      if (name==='box' || name==='mallet') noise(.178,.018,.58,.21);
      if (name==='piano' || name==='felt') {
        noise(.091,.026,.23,.057);
        ring(127,.095,.047); ring(267,.049,.03);
      }
    } else if (name==='thump') {
      for (let i=0;i<out.length;i++) {
        const t=i/rate;
        out[i]=Math.sin(2*Math.PI*(54*t+1.4*(1-Math.exp(-t*52))))*Math.exp(-t*18);
      }
    } else if (name==='rim') {
      ring(792,.5,.019); ring(1286,.36,.015); ring(2391,.14,.01);
      noise(.64,.013,.68,.29);
    } else if (name==='brush') {
      noise(1.5,.038,.81,.59);
    } else if (name==='paper') {
      noise(.97,.095,.58,.19);
      for (let i=0; i<out.length; i++) out[i] *= Math.sin(Math.min(1,i/(rate*.17))*Math.PI*.84);
    } else if (name==='key') {
      noise(.9,.012,.59,.14); ring(524,.56,.018); ring(1320,.37,.011);
    } else if (name==='stamp') {
      noise(.84,.034,.46,.072); ring(116,.83,.055); ring(249,.45,.036); ring(576,.28,.021);
    } else if (name==='knock') {
      ring(178,.85,.071); ring(337,.53,.049); ring(693,.32,.019); noise(.97,.018,.5,.078);
    } else if (name==='blade') {
      noise(1.51,.028,.86,.28); ring(733,.38,.016); ring(1828,.33,.011); ring(2751,.24,.012);
    } else if (name==='bell') {
      ring(554,.7,.57); ring(559,.209,.39); ring(1109,.2,.31);
      ring(1481,.119,.21); ring(2135,.067,.119); noise(.13,.025,.46,.27);
    } else if (name==='mew' || name==='whistle') {
      // 猫叫的开口和收口，哨子的起吹与泄气，均连续改变音高和泛音。
      const cat=name==='mew';
      let p=0;
      for (let i=0;i<out.length;i++) {
        const s=i/out.length, rise=1-Math.exp(-s*14), fall=Math.max(0,(s-.35)/.65);
        const freq=cat ? 362+266*rise-313*fall+12*Math.sin(22*s)
          : 1041+287*rise-178*fall*fall+21*Math.sin(29*s);
        p+=Math.PI*2*freq/rate;
        const breath=Math.min(1,s*12)*Math.min(1,(1-s)*3.8);
        if (cat) {
          const vowel=Math.sin(Math.PI*s);
          out[i]=breath*(Math.sin(p)*.53+Math.sin(2*p)*(.18+.33*vowel)
            +Math.sin(3*p)*.222*vowel+Math.sin(4*p)*.063);
        } else {
          out[i]=breath*((.73+.135*Math.sin(77*s))*Math.sin(p)+.067*Math.sin(2*p)+.087*(rand()-.5));
        }
      }
    } else if (name==='rain') {
      // 连续雨声上叠加稀疏的水滴，每滴有独立的音高、落点和衰减。
      let a=0,b=0;
      for (let i=0;i<out.length;i++) {
        a+=.53*(rand()*2-1-a);
        b+=.054*(a-b);
        out[i]=(a-b)*.58;
      }
      for (let i=0;i<139;i++) {
        const n=Math.floor(rand()*(out.length-1320)), step=(640+rand()*2450)*2*Math.PI/rate;
        let level=.08+rand()**3*.38;
        for (let j=0;j<1200;j++) {
          out[n+j]+=level*Math.sin(step*j*(1+j*.00016));
          level*=.995;
        }
      }
      for (let i=0;i<out.length;i++) out[i]*=Math.min(1,i/(.23*rate),(out.length-i)/(.74*rate));
    }
    const attack = rate*(tone ? tone[0] : .002);
    for (let i=0;i<attack;i++) {
      const t = i/attack;
      out[i] *= t*t*(3-2*t);
    }
    for (let i=0;i<rate*.06;i++) out[out.length-1-i] *= i/(rate*.06);
    // 走完全部路线后也只缓存近期用到的采样。已发声的音符持有自己的引用。
    if (bank.size>=48) bank.delete(bank.keys().next().value);
    bank.set(id,buffer);
    return buffer;
  }

  function room() {
    const impulse = ctx.createBuffer(2,Math.floor(ctx.sampleRate*1.73),ctx.sampleRate);
    const rand = random(4321);
    for (let ch=0; ch<2; ch++) {
      const y = impulse.getChannelData(ch);
      let color=0, energy=0;
      for (let i=0;i<y.length;i++) {
        const t = i/ctx.sampleRate-.021;
        if (t<0) continue;
        color += (.49/(1+t*3))*(rand()*2-1-color);
        y[i] = color*Math.min(1,t*46)*Math.exp(-t*4.2);
        energy += y[i]*y[i];
      }
      const norm = .131/Math.sqrt(energy);
      for (let i=0;i<y.length;i++) y[i] *= norm;
      y[Math.floor(ctx.sampleRate*(.031+ch*.013))] += .084;
      y[Math.floor(ctx.sampleRate*(.079-ch*.016))] -= .062;
    }
    const verb = ctx.createConvolver();
    verb.normalize = false;
    verb.buffer = impulse;
    mix.connect(verb); verb.connect(master);
  }

  function sound(bus, when, name, midi, length, amp, pan) {
    const root = tones[name] ? Math.round(midi/4)*4 : 60;
    const src = ctx.createBufferSource(), env = ctx.createGain();
    src.buffer = sample(name, root);
    src.playbackRate.value = Math.pow(2,(midi-root)/12);
    const start = Math.max(ctx.currentTime,when);
    if (src.detune && (name==='flute' || name==='reed' || name==='horn')) {
      src.detune.setValueAtTime(name==='horn'?-16:-8,start);
      src.detune.linearRampToValueAtTime(0,start+.072);
      if (length>.36) {
        for (let i=0;i*.05+.18<length;i++) {
          const cents=(name==='flute'?7:4)*Math.sin(i*1.58)*Math.min(1,i/5);
          src.detune.linearRampToValueAtTime(cents,start+.18+i*.05);
        }
      }
    }
    const release = tones[name] ? tones[name][1] : .04;
    env.gain.setValueAtTime(amp,start);
    env.gain.setValueAtTime(amp,start+length);
    env.gain.exponentialRampToValueAtTime(amp*.014,start+length+release);
    env.gain.linearRampToValueAtTime(0,start+length+release+.008);
    src.connect(env);
    if (pan && ctx.createStereoPanner) {
      const panner = ctx.createStereoPanner();
      panner.pan.value = Math.max(-1, Math.min(1,pan));
      env.connect(panner); panner.connect(bus);
    } else env.connect(bus);
    src.start(start);
    src.stop(start+length+release+.01);
  }

  function pump() {
    if (!active || paused || hidden || !volume || ctx.state!=='running') return;
    const track=active, {events,length}=track.score, now=ctx.currentTime;
    if (now-track.origin>length) {
      track.origin += length*Math.floor((now-track.origin)/length);
      track.index=0;
    }
    while (track.origin+events[track.index][0] < now+.32) {
      const [offset,...args] = events[track.index++];
      if (track.origin+offset>=now-.043) sound(track.bus,track.origin+offset,...args);
      if (track.index===events.length) { track.origin+=length; track.index=0; }
    }
  }

  function syncMusic() {
    if (!ctx || busy() || (active && active.key===wanted)) return;
    clearInterval(interval);
    const t=ctx.currentTime;
    if (active) {
      const old=active.bus;
      old.gain.setTargetAtTime(.00001,t,.104);
      setTimeout(()=>old.disconnect(),920);
      active=null;
    }
    if (wanted==='off') return;
    if (!scores.has(wanted)) scores.set(wanted,arrange(wanted));
    const bus=ctx.createGain();
    bus.gain.value=0;
    bus.gain.setTargetAtTime(1,t,.17);
    bus.connect(mix);
    active={bus, key:wanted, score:scores.get(wanted), index:0, origin:ctx.currentTime+.055};
    pump();
    interval=setInterval(pump,78);
  }
  const busy = () => paused || hidden || !volume;
  function update() {
    if (!ctx) return;
    clearTimeout(sleepTimer);
    master.gain.setTargetAtTime(busy()?0:volume,ctx.currentTime,.022);
    if (busy()) {
      sleepTimer=setTimeout(()=>{
        if (busy() && ctx.state==='running') ctx.suspend().catch(()=>{});
      },125);
      return;
    }
    if (ctx.state!=='running') ctx.resume().then(pump).catch(()=>{});
    syncMusic();
  }
  function unlock() {
    if (ctx) {
      if (ctx.state!=='running' && !busy()) update();
      return;
    }
    const AC=window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      ctx = new AC();
      if (!busy()) ctx.resume().then(pump).catch(()=>{});
      mix=ctx.createGain(); master=ctx.createGain();
      master.gain.value=0;
      mix.connect(master); master.connect(ctx.destination);
      room();
      update();
    } catch (e) {
      if (ctx) ctx.close().catch(()=>{});
      ctx=null;
    }
  }

  // 以同一组琴键为按键、来信和存档提供短促反馈。
  const cues = {
    tap:     [[0,'rim',55,.055,.058,0],[0,'felt',74,.042,.037,0]],
    choice:  [[0,'nylon',65,.11,.098,-.18],[.068,'tine',72,.19,.116,.13]],
    heart:   [[0,'glass',72,.17,.085,-.2],[.09,'glass',74,.16,.084,0],[.18,'glass',79,.36,.087,.2]],
    message: [[0,'tine',72,.126,.154,0],[.138,'tine',74,.25,.116,0]],
    save:    [[0,'nylon',69,.19,.104,-.09],[.094,'glass',77,.28,.088,.09]],
    reveal:  [[0,'thump',56,.31,.132,0],[0,'felt',41,1.06,.181,0],[.09,'felt',60,.95,.132,-.24],
              [.193,'glass',73,.82,.092,.38],[.37,'glass',79,.96,.052,-.44]],
    page:    [[0,'paper',62,.21,.108,-.2],[.092,'paper',57,.18,.078,.22]],
    busy:    [[0,'key',62,.084,.156,-.21],[.081,'key',56,.087,.135,.12],[.141,'key',59,.082,.122,-.09],
              [.266,'key',65,.088,.145,.25],[.343,'key',55,.094,.17,.11],[.39,'paper',64,.17,.108,.17]],
    stamp:   [[0,'paper',67,.09,.079,-.2],[.058,'stamp',59,.223,.203,.04],[.163,'key',50,.12,.063,.08]],
    cat:     [[0,'mew',60,.594,.115,-.13]],
    whistle: [[0,'whistle',59,.356,.078,.14]],
    knock:   [[0,'knock',59,.21,.179,-.09],[.198,'knock',61,.219,.162,.04]],
    shutter: [[0,'blade',64,.061,.126,-.15],[.035,'key',54,.091,.087,.14],[.106,'blade',55,.139,.148,.12],
              [.135,'key',62,.086,.096,.09]],
    rain:    [[0,'rain',60,2.79,.094,-.76],[.022,'rain',61,2.68,.091,.76]],
    bell:    [[0,'bell',60,1.68,.116,-.13],[.52,'bell',55,1.63,.109,.15]]
  };
  const cooldown = {tap:.054, busy:.33, stamp:.22, cat:.47, whistle:.38, knock:.34, rain:2.43, bell:1.55};
  const recent = new Map();
  window.Score = Object.freeze({
    unlock,
    play(name) {
      if (name!=='off' && !Object.prototype.hasOwnProperty.call(pieces,name)) return;
      wanted=name;
      syncMusic();
    },
    volume(n) {
      if (n!==undefined && Number.isFinite(+n)) {
        volume=Math.max(0,Math.min(1,+n));
        update();
      }
      return volume;
    },
    pause(flag) { paused=!!flag; update(); },
    fx(name) {
      if (!ctx || busy() || !Array.isArray(cues[name])) return;
      const t=ctx.currentTime;
      if (recent.has(name) && t-recent.get(name)<(cooldown[name] || .115)) return;
      recent.set(name,t);
      for (const [offset,...args] of cues[name]) sound(mix,t+.004+offset,...args);
    }
  });
  document.addEventListener('visibilitychange',()=>{hidden=document.hidden;update();});
  window.addEventListener('pagehide',()=>{hidden=true;update();});
  window.addEventListener('pageshow',()=>{hidden=document.hidden;update();});
})();
