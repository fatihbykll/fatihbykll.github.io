import math, hashlib
class CaesarCipher:
    @staticmethod
    def encrypt(text: str, shift: int) -> str:
        try:
            shift = int(shift)
        except:
            shift = 3
        return CaesarCipher._process(text, shift)

    @staticmethod
    def decrypt(text: str, shift: int) -> str:
        try:
            shift = int(shift)
        except:
            shift = 3
        return CaesarCipher._process(text, -shift)

    @staticmethod
    def _process(text: str, shift: int) -> str:
        result = []
        for char in text:
            if char.isalpha():
                base = ord('A') if char.isupper() else ord('a')
                shifted = (ord(char) - base + shift) % 26
                result.append(chr(base + shifted))
            else:
                result.append(char)
        return ''.join(result)
class VigenereCipher:
    @staticmethod
    def encrypt(text: str, key: str) -> str:
        return VigenereCipher._process(text, key, decrypt=False)

    @staticmethod
    def decrypt(text: str, key: str) -> str:
        return VigenereCipher._process(text, key, decrypt=True)

    @staticmethod
    def _process(text: str, key: str, decrypt: bool = False) -> str:
        if not key:
            key = "KEY"
        key = prepare_text(key)
        if not key:
            key = "A"
        result = []
        key_index = 0
        for char in text:
            if char.isalpha():
                base = ord('A') if char.isupper() else ord('a')
                k = ord(key[key_index % len(key)]) - ord('A')
                if decrypt:
                    k = -k
                shifted = (ord(char) - base + k) % 26
                result.append(chr(base + shifted))
                key_index += 1
            else:
                result.append(char)
        return ''.join(result)
class MD5Hash:
    @staticmethod
    def hash(text: str) -> str:
        return hashlib.md5(text.encode()).hexdigest()
def prepare_text(text: str) -> str:
    return ''.join(filter(str.isalpha, text)).upper()
