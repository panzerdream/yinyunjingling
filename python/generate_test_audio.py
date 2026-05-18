#!/usr/bin/env python3
import struct
import math

def generate_wav_file():
    sample_rate = 44100
    duration = 4
    num_channels = 1
    bits_per_sample = 16
    
    notes = [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25]
    note_duration = 0.5
    
    total_samples = int(sample_rate * duration)
    samples = []
    
    for i, freq in enumerate(notes):
        num_note_samples = int(sample_rate * note_duration)
        for j in range(num_note_samples):
            if len(samples) >= total_samples:
                break
            t = j / sample_rate
            sample = 0.5 * math.sin(2 * math.pi * freq * t)
            samples.append(int(sample * 32767))
    
    while len(samples) < total_samples:
        samples.append(0)
    
    byte_rate = sample_rate * num_channels * bits_per_sample // 8
    block_align = num_channels * bits_per_sample // 8
    subchunk2_size = len(samples) * num_channels * bits_per_sample // 8
    chunk_size = 36 + subchunk2_size
    
    with open('test_melody.wav', 'wb') as f:
        f.write(b'RIFF')
        f.write(struct.pack('<I', chunk_size))
        f.write(b'WAVE')
        f.write(b'fmt ')
        f.write(struct.pack('<I', 16))
        f.write(struct.pack('<H', 1))
        f.write(struct.pack('<H', num_channels))
        f.write(struct.pack('<I', sample_rate))
        f.write(struct.pack('<I', byte_rate))
        f.write(struct.pack('<H', block_align))
        f.write(struct.pack('<H', bits_per_sample))
        f.write(b'data')
        f.write(struct.pack('<I', subchunk2_size))
        for sample in samples:
            f.write(struct.pack('<h', sample))
    
    print('已生成测试音频: python/test_melody.wav')
    print('这是一个 C 大调音阶 (Do Re Mi Fa Sol La Si Do)')
    print('现在你可以在浏览器里上传这个文件来测试了！')

if __name__ == '__main__':
    generate_wav_file()
