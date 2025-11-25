import { Note } from './types';

// Updated Danso Scale: One octave lower (Standard range)
// Jung: A4
// Im: B4
// Mu: C#5
// Hwang: Eb5
// Tae: F#5 (Raised from F5 based on user feedback)

export const DANSO_NOTES: Note[] = [
  {
    id: 'jung',
    hanja: '仲',
    hangul: '중',
    pitchHz: 440.00, // A4
    fingering: { back: true, hole1: true, hole2: true, hole3: true, hole4: false },
    description: "4번째 구멍까지 모두 막으면 '중(仲)'. 'A (라)' 음이 납니다."
  },
  {
    id: 'im',
    hanja: '林',
    hangul: '임',
    pitchHz: 493.88, // B4
    fingering: { back: true, hole1: true, hole2: true, hole3: false, hole4: false },
    description: "3번째 구멍까지 막으면 '임(林)'. 'B (시)' 음이 납니다."
  },
  {
    id: 'mu',
    hanja: '無',
    hangul: '무',
    pitchHz: 554.37, // C#5
    fingering: { back: true, hole1: true, hole2: false, hole3: false, hole4: false },
    description: "2번째 구멍까지 막으면 '무(無)'. 'C# (도#)' 음이 납니다."
  },
  {
    id: 'hwang',
    hanja: '潢',
    hangul: '황',
    pitchHz: 622.25, // Eb5
    fingering: { back: true, hole1: false, hole2: false, hole3: false, hole4: false },
    description: "1번째 구멍(뒤)만 막으면 '황(潢)'. 'Eb (미b)' 음이 납니다."
  },
  {
    id: 'tae',
    hanja: '汰',
    hangul: '태',
    pitchHz: 739.99, // F#5
    fingering: { back: false, hole1: false, hole2: false, hole3: false, hole4: false },
    description: "모든 구멍을 열면 '태(汰)'. 'F# (파#)' 음이 납니다."
  }
];

export const SYSTEM_INSTRUCTION = `
당신은 한국의 전통 악기 '단소'를 가르치는 선생님입니다.
다음 지침을 따라주세요:
1. 율명은 오직 한글(태, 황, 무, 임, 중)과 한자(汰, 潢, 無, 林, 仲)로만 표기하세요.
2. 음계는 '중(A) - 임(B) - 무(C#) - 황(Eb) - 태(F#)' 순서로 설명해주세요.
3. 구멍 설명 시:
   - 태: 다 뗀 상태
   - 황: 뒤 구멍(1번)만 막음
   - 무: 뒤(1번) + 앞 위(2번) 막음
   - 임: 뒤(1번) + 앞 위(2번) + 앞 중간(3번) 막음
   - 중: 뒤(1번) + 앞 위(2번) + 앞 중간(3번) + 앞 아래(4번) 막음
4. 말투는 친절하고 격려하는 어조를 유지하세요.
`;