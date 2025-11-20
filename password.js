
    const lowerLetters = 'abcdefghijklmnopqrstuvwxyz';
    const upperLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const digits = '0123456789';
    const specialChars = "!@#$%^&*()-_=+[]{};:'\\\",.<>/?\\|`~";

    const allChars = lowerLetters + upperLetters + digits + specialChars;

    const passwordOutput = document.getElementById('passwordOutput');
    const generateBtn = document.getElementById('generateBtn');

    generateBtn.addEventListener('click', generatePassword);

    function generatePassword() {
      const length = 20;

      const requiredChars = [];
      requiredChars.push(randomFrom(lowerLetters));
      requiredChars.push(randomFrom(upperLetters));
      requiredChars.push(randomFrom(digits));
      requiredChars.push(randomFrom(specialChars));

      const remainingCount = length - requiredChars.length;
      for (let i = 0; i < remainingCount; i++) {
        requiredChars.push(randomFrom(allChars));
      }

      const shuffled = shuffleArray(requiredChars);

      const password = shuffled.join('');
      passwordOutput.value = password;
    }

    function randomFrom(charSet) {
      const randomIndex = secureRandomNumber(0, charSet.length - 1);
      return charSet.charAt(randomIndex);
    }

    function secureRandomNumber(min, max) {
      const range = max - min + 1;
      if (range <= 0) return min;

      const maxUint32 = 0xFFFFFFFF;
      const bucketSize = Math.floor((maxUint32 + 1) / range);
      const maxAcceptable = bucketSize * range - 1;

      const uint32 = new Uint32Array(1);
      let r;
      do {
        window.crypto.getRandomValues(uint32);
        r = uint32[0];
      } while (r > maxAcceptable);

      return min + (r % range);
    }

    function shuffleArray(array) {
      const a = array.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = secureRandomNumber(0, i);
        const tmp = a[i];
        a[i] = a[j];
        a[j] = tmp;
      }
      return a;
    }

