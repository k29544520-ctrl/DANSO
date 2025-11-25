import React, { useRef, useEffect } from 'react';

interface TonePlayerProps {
  playTrigger: number;
  frequency: number;
}

const TonePlayer: React.FC<TonePlayerProps> = ({ playTrigger, frequency }) => {
  const audioContextRef = useRef<AudioContext | null>(null);

  const playDansoSound = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    
    const ctx = audioContextRef.current;
    if (ctx.state === 'suspended') {
        ctx.resume();
    }

    const t = ctx.currentTime;
    const duration = 2.0; // Sustain duration

    // Master Gain
    const masterGain = ctx.createGain();
    masterGain.connect(ctx.destination);
    masterGain.gain.setValueAtTime(0, t);
    
    // 1. Breath Attack (Chiff) - The initial "Tuh" sound
    const attackBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.05, ctx.sampleRate);
    const attackData = attackBuffer.getChannelData(0);
    for (let i = 0; i < attackBuffer.length; i++) {
        attackData[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / attackBuffer.length, 3);
    }
    const attackSource = ctx.createBufferSource();
    attackSource.buffer = attackBuffer;
    
    const attackFilter = ctx.createBiquadFilter();
    attackFilter.type = 'bandpass';
    // Lowered attack frequency for the lower octave (more "wood" thud)
    attackFilter.frequency.value = 1200; 
    attackFilter.Q.value = 1.0;
    
    const attackGain = ctx.createGain();
    attackGain.gain.value = 0.5; // Stronger initial hit
    
    attackSource.connect(attackFilter);
    attackFilter.connect(attackGain);
    attackGain.connect(masterGain);
    attackSource.start(t);

    // 2. Continuous Breath Noise (Air flow)
    const noiseBufferSize = ctx.sampleRate * duration;
    const noiseBuffer = ctx.createBuffer(1, noiseBufferSize, ctx.sampleRate);
    const noiseData = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBufferSize; i++) {
        noiseData[i] = (Math.random() * 2 - 1) * 0.15;
    }
    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.value = frequency * 2; // Air noise related to pitch
    noiseFilter.Q.value = 0.5;

    const noiseGain = ctx.createGain();
    // Noise envelope: swell in slightly then sustain
    noiseGain.gain.setValueAtTime(0, t);
    noiseGain.gain.linearRampToValueAtTime(0.08, t + 0.1); 
    noiseGain.gain.linearRampToValueAtTime(0.04, t + 0.5);
    noiseGain.gain.linearRampToValueAtTime(0, t + duration);

    noiseSource.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(masterGain);
    noiseSource.start(t);


    // 3. Tonal Oscillators
    // Oscillator 1: Sine (The fundamental "pure" tone)
    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(frequency, t);

    // Oscillator 2: Triangle (Harmonics - gives the "bamboo" character)
    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(frequency, t);
    
    // Vibrato LFO - Essential for Danso feel
    const vibrato = ctx.createOscillator();
    vibrato.frequency.value = 4.5; // Slower, deeper vibrato for lower register
    const vibratoGain = ctx.createGain();
    vibratoGain.gain.value = frequency * 0.015; 
    
    vibrato.connect(vibratoGain);
    vibratoGain.connect(osc1.frequency);
    vibratoGain.connect(osc2.frequency);
    vibrato.start(t);

    // Main Tone Envelope
    const toneGain = ctx.createGain();
    toneGain.gain.setValueAtTime(0, t);
    // Soft attack typical of flute
    toneGain.gain.linearRampToValueAtTime(0.7, t + 0.1); 
    toneGain.gain.exponentialRampToValueAtTime(0.5, t + 0.5); // Sustain level
    toneGain.gain.linearRampToValueAtTime(0, t + duration);

    // Mixing Oscillators
    const osc1Gain = ctx.createGain();
    osc1Gain.gain.value = 0.7; // Sine dominance
    const osc2Gain = ctx.createGain();
    osc2Gain.gain.value = 0.25; // Increased harmonics for warmer sound

    osc1.connect(osc1Gain);
    osc2.connect(osc2Gain);
    
    osc1Gain.connect(toneGain);
    osc2Gain.connect(toneGain);
    toneGain.connect(masterGain);

    // 4. Resonance Filter (The "Body" of the instrument)
    const tubeFilter = ctx.createBiquadFilter();
    tubeFilter.type = 'lowpass';
    // Lower cutoff for warmer sound (removes harsh high freq digital artifacts)
    tubeFilter.frequency.setValueAtTime(3000, t); 
    tubeFilter.Q.value = 0.5;
    
    // Connect Master to Filter, then Destination
    masterGain.disconnect();
    masterGain.connect(tubeFilter);
    tubeFilter.connect(ctx.destination);

    // Start Oscillators
    osc1.start(t);
    osc2.start(t);
    masterGain.gain.setValueAtTime(1, t);

    // Cleanup
    setTimeout(() => {
        osc1.stop();
        osc2.stop();
        vibrato.stop();
        attackSource.stop();
        noiseSource.stop();
    }, duration * 1000 + 100);
  };

  useEffect(() => {
    if (playTrigger > 0 && frequency > 0) {
      playDansoSound();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playTrigger]);

  return null;
};

export default TonePlayer;