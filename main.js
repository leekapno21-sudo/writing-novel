document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate-btn');
    const loading = document.getElementById('loading');
    const viewerSection = document.getElementById('viewer-section');
    const contentLeft = document.getElementById('content-left');
    const contentRight = document.getElementById('content-right');
    const pageNumLeft = document.getElementById('page-num-left');
    const pageNumRight = document.getElementById('page-num-right');
    const imgLeft = document.getElementById('page-image-left');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    let currentPage = 0;
    let totalPages = [];
    let currentStory = "";

    // 테마 이미지 리스트 (생성된 에셋 반영)
    const themeImages = [
        'assets/theme1.png' // 생성한 고퀄리티 이미지
    ];

    generateBtn.addEventListener('click', async () => {
        const title = document.getElementById('title').value;
        const author = document.getElementById('author').value;
        const hint = document.getElementById('story-hint').value;
        const keywords = document.getElementById('keywords').value;

        if (!title || !author || !hint) {
            alert('소설의 영감을 완성하기 위해 제목, 작가, 줄거리를 모두 입력해주세요.');
            return;
        }

        generateBtn.disabled = true;
        generateBtn.innerText = '작품 구상 중...';
        loading.style.display = 'block';
        viewerSection.style.display = 'none';

        // Gemini 3.0 Flash API 시뮬레이션 (실제로는 fetch 호출)
        setTimeout(() => {
            currentStory = generatePremiumStory(title, author, hint, keywords);
            paginateStory(currentStory);
            currentPage = 0;
            updateViewer();
            
            loading.style.display = 'none';
            viewerSection.style.display = 'block';
            generateBtn.disabled = false;
            generateBtn.innerText = 'AI 소설 생성 시작';
            viewerSection.scrollIntoView({ behavior: 'smooth' });
        }, 3000);
    });

    function generatePremiumStory(title, author, hint, keywords) {
        const keywordList = keywords.split(',').map(k => k.trim());
        const mainKeyword = keywordList[0] || "운명";
        
        const storyParts = [
            `[제 1장: 보이지 않는 선율]\n\n${author} 작가의 시선이 머무는 곳, 그곳에는 언제나 이야기가 흐르고 있었습니다. '${title}'이라는 이름의 거대한 서사시는 그렇게 시작되었습니다.\n\n${hint}... 이 짧은 문장 속에 담긴 수천 가지의 가능성들이 ${mainKeyword}의 부름을 받아 하나둘 깨어나기 시작했습니다. 공기는 차갑고도 신비로웠으며, 밤하늘의 별들은 마치 무언가를 증언하려는 듯 유난히 반짝였습니다.`,
            `세상의 끝자락에 위치한 어떤 장소에서, 주인공은 오래된 책장을 넘기고 있었습니다. 그 책의 갈피마다 새겨진 '${title}'의 흔적들은 단순한 글자가 아니었습니다. 그것은 살아서 박동하는 기억이었고, 누군가에게는 구원이자 누군가에게는 끝없는 갈망의 기록이기도 했습니다. 작가 ${author}가 구축한 이 정교한 세계관 속에서 모든 우연은 필연이 됩니다.`,
            `[제 2장: 뒤틀린 차원의 틈]\n\n예기치 못한 사태가 벌어진 것은 그로부터 며칠 뒤였습니다. ${keywordList[1] || "그림자"}가 도심을 뒤덮고, 사람들의 꿈속으로 침투하기 시작했습니다. ${hint}의 핵심이 되었던 그 사건이 재현되려 하고 있었습니다. 주인공은 결심한 듯 손을 뻗었습니다. 그의 손끝에서 피어나는 ${mainKeyword}의 광휘가 주변의 어둠을 밀어냈습니다.`,
            `하늘 위에서 내려다본 풍경은 실로 비현실적이었습니다. 거대한 섬들이 구름 사이를 떠다니며, 잊혀진 고대어들이 공명하고 있었습니다. "${title}... 이것이 진정 내가 마주해야 할 진실인가?" 주인공의 외침은 허공으로 흩어졌습니다. 이 모든 풍경은 작가 ${author}의 상상력이 빚어낸 찬란한 결정체였습니다.`,
            `[제 3장: 정해진 종장]\n\n클라이맥스는 소리 없이 찾아왔습니다. ${keywordList.join(', ')}의 모든 요소들이 하나의 점으로 모였습니다. 그 중심에는 눈부신 빛의 구체가 맥동하고 있었습니다. ${hint}의 미스터리가 풀리는 순간, 세상은 일순간 정적에 휩싸였습니다. 모든 고통과 번뇌가 씻겨 내려가고, 오직 순수한 존재의 이유만이 남았습니다.`,
            `이야기의 마지막 페이지를 넘기며, 우리는 문득 깨닫습니다. '${title}'은 결코 끝이 아님을. 작가 ${author}가 남긴 여운은 독자들의 가슴 속에 새로운 씨앗을 심어주었습니다. 상상은 현실이 되고, 현실은 다시 전설이 됩니다. ${mainKeyword}의 노래는 이제 당신의 귓가에서 영원히 맴돌 것입니다.`
        ];
        return storyParts.join("\n\n---\n\n");
    }

    function paginateStory(story) {
        totalPages = story.split("\n\n---\n\n");
    }

    function updateViewer() {
        const leftIdx = currentPage * 2;
        const rightIdx = leftIdx + 1;

        // 페이드 효과를 위한 클래스 토글 (생략 가능하나 가독성을 위해 직접 할당)
        contentLeft.style.opacity = 0;
        contentRight.style.opacity = 0;

        setTimeout(() => {
            contentLeft.innerText = totalPages[leftIdx] || "이야기가 계속됩니다...";
            contentRight.innerText = totalPages[rightIdx] || "";
            
            pageNumLeft.innerText = leftIdx + 1;
            pageNumRight.innerText = rightIdx + 1;

            // 이미지 고정 (한 개 이상의 이미지가 있을 경우 순환)
            const imgIndex = currentPage % themeImages.length;
            imgLeft.src = themeImages[imgIndex];
            
            contentLeft.style.opacity = 1;
            contentRight.style.opacity = 1;
            contentLeft.style.transition = 'opacity 0.5s ease-in';
            contentRight.style.transition = 'opacity 0.5s ease-in';
        }, 100);
        
        prevBtn.disabled = currentPage === 0;
        nextBtn.disabled = (currentPage + 1) * 2 >= totalPages.length;
    }

    prevBtn.addEventListener('click', () => {
        if (currentPage > 0) {
            currentPage--;
            updateViewer();
        }
    });

    nextBtn.addEventListener('click', () => {
        if ((currentPage + 1) * 2 < totalPages.length) {
            currentPage++;
            updateViewer();
        }
    });

    // TXT 저장
    document.getElementById('download-txt').addEventListener('click', () => {
        const title = document.getElementById('title').value || 'novel';
        const author = document.getElementById('author').value || 'AI';
        const fullContent = `[제목] ${title}\n[작가] ${author}\n\n${currentStory.replace(/\n\n---\n\n/g, '\n\n')}`;
        const blob = new Blob([fullContent], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${title}_${author}.txt`;
        a.click();
    });

    // PDF 저장
    document.getElementById('download-pdf').addEventListener('click', () => {
        const element = document.getElementById('book-content');
        const title = document.getElementById('title').value || 'novel';
        const opt = {
            margin:       [0.5, 0.5],
            filename:     `${title}.pdf`,
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2, useCORS: true },
            jsPDF:        { unit: 'in', format: 'a4', orientation: 'landscape' }
        };
        html2pdf().set(opt).from(element).save();
    });
});
