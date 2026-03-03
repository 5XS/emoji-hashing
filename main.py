import struct

def ultra_emoji_hash(text, length=16):
    ranges = [
        (0x1F600, 0x1F64F), # Emoticons
        (0x1F300, 0x1F5FF), # Misc Symbols
        (0x1F680, 0x1F6FF), # Transport
        (0x1F900, 0x1F9FF)  # Supplemental Symbols
    ]
    
    pool = []
    for start, end in ranges:
        pool.extend(range(start, end + 1))
    
    h = 0xCBF29CE484222325 # FNV offset basis
    prime = 0x100000001B3  # FNV prime
    
    data = text.encode('utf-8')
    for byte in data:
        h ^= byte
        h = (h * prime) & 0xFFFFFFFFFFFFFFFF
        
    def mix(n):
        n ^= (n >> 33)
        n = (n * 0xff51afd7ed558ccd) & 0xFFFFFFFFFFFFFFFF
        n ^= (n >> 33)
        n = (n * 0xc4ceb9fe1a85ec53) & 0xFFFFFFFFFFFFFFFF
        n ^= (n >> 33)
        return n

    result = []
    state = mix(h)
    
    for i in range(length):
        index = state % len(pool)
        result.append(chr(pool[index]))
        
        state = mix(state + i + 0x9E3779B9) # golden ratio
        
    return "".join(result)

# Example
key1 = "password123"

print(f"Key 1: {ultra_emoji_hash(key1)}")
