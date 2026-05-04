// Audio system for musical notes and chords
// Using Web Audio API to generate tones

class MusicAudio {
    constructor() {
        this.audioContext = null;
        this.oscillators = [];
        this.gainNodes = [];
        this.isPlaying = false;
        this.initAudioContext();

        // Note frequencies (A4 = 440Hz)
        this.noteFrequencies = {
            // Oitava 3
            'C3': 130.81,
            'C#3': 138.59,
            'D3': 146.83,
            'D#3': 155.56,
            'E3': 164.81,
            'F3': 174.61,
            'F#3': 185.00,
            'G3': 196.00,
            'G#3': 207.65,
            'A3': 220.00,
            'A#3': 233.08,
            'B3': 246.94,

            // Oitava 4
            'C4': 261.63,
            'C#4': 277.18,
            'D4': 293.66,
            'D#4': 311.13,
            'E4': 329.63,
            'F4': 349.23,
            'F#4': 369.99,
            'G4': 392.00,
            'G#4': 415.30,
            'A4': 440.00,
            'A#4': 466.16,
            'B4': 493.88,

            // Oitava 5
            'C5': 523.25,
            'C#5': 554.37,
            'D5': 587.33,
            'D#5': 622.25,
            'E5': 659.25,
            'F5': 698.46,
            'F#5': 739.99,
            'G5': 783.99,
            'G#5': 830.61,
            'A5': 880.00,
            'A#5': 932.33,
            'B5': 987.77,
        };

        // Portuguese note names to frequencies
        this.portugueseNotes = {
            'Dó': 'C4',
            'Ré': 'D4',
            'Mi': 'E4',
            'Fá': 'F4',
            'Sol': 'G4',
            'Lá': 'A4',
            'Si': 'B4',
            'Dó♯': 'C#4',
            'Ré♯': 'D#4',
            'Mi♯': 'E#4',
            'Fá♯': 'F#4',
            'Sol♯': 'G#4',
            'Lá♯': 'A#4',
            'Si♯': 'B#4',
            'Dó♭': 'B3',
            'Ré♭': 'C#4',
            'Mi♭': 'D#4',
            'Fá♭': 'E4',
            'Sol♭': 'F#4',
            'Lá♭': 'G#4',
            'Si♭': 'A#4',
        };

        // Chord definitions (root note + relative semitones)
        this.chords = {
            'C': ['C4', 'E4', 'G4'],           // Dó Maior
            'Cm': ['C4', 'D#4', 'G4'],         // Dó Menor
            'C°': ['C4', 'D#4', 'F#4'],        // Dó Diminuto
            'C+': ['C4', 'E4', 'G#4'],         // Dó Aumentado
            'Dm': ['D4', 'F4', 'A4'],          // Ré Menor
            'Em': ['E4', 'G4', 'B4'],          // Mi Menor
            'F': ['F4', 'A4', 'C5'],           // Fá Maior
            'G': ['G4', 'B4', 'D5'],           // Sol Maior
            'Am': ['A4', 'C5', 'E5'],          // Lá Menor
            'B°': ['B4', 'D5', 'F5'],          // Si Diminuto
            // Tétrades (4 notas)
            'Cmaj7': ['C4', 'E4', 'G4', 'B4'], // Dó com sétima maior
            'C7': ['C4', 'E4', 'G4', 'A#4'],   // Dó dominante
            'Cm7': ['C4', 'D#4', 'G4', 'A#4'], // Dó menor com sétima menor
            'CmM7': ['C4', 'D#4', 'G4', 'B4'], // Dó menor com sétima maior
            'Cm7(♭5)': ['C4', 'D#4', 'F#4', 'A#4'], // Dó meio diminuto
        };
    }

    initAudioContext() {
        if (!this.audioContext) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.audioContext = new AudioContext();
        }
    }

    playNote(noteName, duration = 1.0) {
        this.initAudioContext();

        // Get frequency
        let frequency;
        if (this.noteFrequencies[noteName]) {
            frequency = this.noteFrequencies[noteName];
        } else if (this.portugueseNotes[noteName]) {
            frequency = this.noteFrequencies[this.portugueseNotes[noteName]];
        } else {
            console.warn('Note not found:', noteName);
            return;
        }

        this.playFrequency(frequency, duration);
    }

    playFrequency(frequency, duration = 1.0) {
        const now = this.audioContext.currentTime;
        const endTime = now + duration;

        // Create oscillator
        const oscillator = this.audioContext.createOscillator();
        oscillator.type = 'sine';
        oscillator.frequency.value = frequency;

        // Create gain for volume control and fade
        const gainNode = this.audioContext.createGain();
        gainNode.gain.setValueAtTime(0.3, now);

        // Fade out at the end
        gainNode.gain.exponentialRampToValueAtTime(0.01, endTime);

        // Connect and start
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.start(now);
        oscillator.stop(endTime);

        this.oscillators.push(oscillator);
        this.gainNodes.push(gainNode);

        // Clean up after sound finishes
        setTimeout(() => {
            const idx = this.oscillators.indexOf(oscillator);
            if (idx > -1) {
                this.oscillators.splice(idx, 1);
                this.gainNodes.splice(idx, 1);
            }
        }, duration * 1000 + 100);
    }

    playChord(chordName, duration = 1.5) {
        if (this.chords[chordName]) {
            const notes = this.chords[chordName];
            notes.forEach((note, index) => {
                // Slight delay between notes for arpeggio effect
                setTimeout(() => {
                    this.playFrequency(this.noteFrequencies[note], duration);
                }, index * 50);
            });
        } else {
            console.warn('Chord not found:', chordName);
        }
    }

    stopAll() {
        this.oscillators.forEach(osc => {
            try {
                osc.stop();
            } catch (e) {
                // Already stopped
            }
        });
        this.oscillators = [];
        this.gainNodes = [];
    }
}

// Initialize the music audio system
const musicAudio = new MusicAudio();

// Setup event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
    // Note buttons
    const noteButtons = document.querySelectorAll('.note-btn');
    noteButtons.forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault();
            const noteNameEl = this.querySelector('.note-name');
            if (noteNameEl) {
                const noteName = noteNameEl.textContent.trim();
                musicAudio.playNote(noteName, 0.8);

                // Visual feedback
                button.style.opacity = '0.7';
                setTimeout(() => {
                    button.style.opacity = '1';
                }, 100);
            }
        });
    });

    // Chord cards
    const chordCards = document.querySelectorAll('.chord-card');
    chordCards.forEach(card => {
        // Make chord cards clickable
        card.style.cursor = 'pointer';
        card.addEventListener('click', function (e) {
            const chordNameEl = this.querySelector('.chord-name');
            if (chordNameEl) {
                const chordName = chordNameEl.textContent.trim();
                // Extract just the chord symbol (e.g., "C" from "C (Dó M)")
                const chordSymbol = chordName.split(' ')[0];
                musicAudio.playChord(chordSymbol, 1.5);

                // Visual feedback
                this.style.opacity = '0.7';
                setTimeout(() => {
                    this.style.opacity = '1';
                }, 100);
            }
        });

        // Add visual indicator that it's clickable
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 4px 12px rgba(201, 168, 76, 0.2)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });

    // Degree cards (campo harmônico)
    const degreeCards = document.querySelectorAll('.degree-card');
    degreeCards.forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', function (e) {
            const chordEl = this.querySelector('.deg-chord');
            if (chordEl) {
                const chordText = chordEl.textContent.trim();
                // Extract the chord symbol (e.g., "C" from "Dó M\nC" or "Dó M<br/>C")
                const lines = chordText.split(/[\n<br>]+/);
                let chordSymbol = '';

                // Find the chord symbol (usually uppercase letters with optional modifiers)
                for (let line of lines) {
                    line = line.trim();
                    if (/^[A-G][#♯]?(m|maj7|7|°|M|\+|\(♭5\))?$/.test(line)) {
                        chordSymbol = line;
                        break;
                    }
                }

                if (!chordSymbol && lines.length > 0) {
                    // Fallback: take the last non-empty line
                    for (let i = lines.length - 1; i >= 0; i--) {
                        if (lines[i].trim()) {
                            chordSymbol = lines[i].trim();
                            break;
                        }
                    }
                }

                if (chordSymbol && musicAudio.chords[chordSymbol]) {
                    musicAudio.playChord(chordSymbol, 1.5);

                    // Visual feedback
                    this.style.opacity = '0.7';
                    setTimeout(() => {
                        this.style.opacity = '1';
                    }, 100);
                }
            }
        });

        // Add hover effect
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 4px 12px rgba(201, 168, 76, 0.2)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });

    console.log('Music audio system initialized. Click on notes and chords to hear them!');
});
