if (Date.now() >= Date.parse('2027-03-01T00:00:00+09:00')) {
  document.querySelectorAll('.position').forEach(el => el.textContent = '조교수 · 2027. 3. 1. 임용')
}
const hero = document.querySelector('.hero')
const caption = document.querySelector('#caption')
const descriptions = [caption.innerHTML,
  '로봇 발에 장착한 6축 힘·토크 센서로<br>보행 중 발에 작용하는 힘과 모멘트를 측정합니다.',
  '센서와 구동기를 사족보행 플랫폼에 통합하고<br>실제 로봇에서 제어 알고리즘을 검증합니다.']
hero.querySelectorAll('button').forEach((button, index) => {
  button.onclick = () => {
    const frame = (+hero.dataset.frame + (index ? 1 : 2)) % 3
    hero.dataset.frame = frame
    caption.innerHTML = descriptions[frame]
    hero.querySelector('progress').value = frame + 1
    document.querySelector('#count').textContent = '0' + (frame + 1)
  }
})
