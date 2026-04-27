// 가상의 사용자 아이디 배열
const onlineUsers = ['떡볶이', '치즈 돈가스', '봄동 비빔밥', '계란말이', '스팸'];

document.addEventListener('DOMContentLoaded', () => {
  // 1. 온라인 유저 목록 동적 생성
  const onlineUsersList = document.getElementById('online-users');
  if (onlineUsersList) {
    onlineUsers.forEach(user => {
      const listItem = document.createElement('li');
      listItem.textContent = user;
      onlineUsersList.appendChild(listItem);
    });
  }

  // 2. 마우스 근접 감지 사이드바 기능 개선
  const sidebar = document.getElementById('online-sidebar');
  const trigger = document.getElementById('sidebar-trigger');

  if (sidebar && trigger) {
    trigger.addEventListener('mouseenter', () => {
      sidebar.style.right = '0';
    });

    sidebar.addEventListener('mouseleave', () => {
      sidebar.style.right = '-250px';
    });
    
    trigger.addEventListener('mouseleave', (e) => {
        if (e.relatedTarget !== sidebar) {
            sidebar.style.right = '-250px';
        }
    });
  }

  // 3. 이미지 슬라이드 기능
  const slides = document.querySelectorAll('.slideshow img');
  if (slides.length > 0) {
    let currentSlideIndex = 0;
    function showNextSlide() {
      slides.forEach(slide => {
        slide.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
        slide.classList.remove('active');
      });
      slides[currentSlideIndex].classList.add('active');
      currentSlideIndex = (currentSlideIndex + 1) % slides.length;
    }
    setInterval(showNextSlide, 3000);
  }

  // 4. 게시글 추가 기능
  const submitBtn = document.getElementById('submit-btn');
  const postContainer = document.getElementById('post-container');
  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      const title = document.getElementById('post-title').value;
      const content = document.getElementById('post-content').value;
      if (title.trim() && content.trim()) {
        const post = document.createElement('div');
        post.classList.add('post');
        post.innerHTML = `<h2>${title}</h2><p>${content}</p>`;
        postContainer.appendChild(post);
        document.getElementById('post-title').value = '';
        document.getElementById('post-content').value = '';
      }
    });
  }
});

function showAlert(schedule) {
  if (schedule) alert(schedule);
}