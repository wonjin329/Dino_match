// 16종 공룡 데이터 정의
const DINO_DATA = {
    "티라노사우루스": { 
        emoji: "🦖", 
        tagline: "강렬한 카리스마 티라노형", 
        keywords: ["카리스마", "리더십", "강렬함", "압도적"],
        celebs: { male: ["공유", "김우빈"], female: ["한소희", "ITZY 예지"] },
        char: "날카로운 눈매와 뚜렷한 턱선이 매력적인 당신!", 
        faceAnalysis: "티라노사우루스형은 <strong>강렬한 T존과 각진 턱선</strong>이 특징입니다. 눈매가 날카롭고 매서운 편이지만, 그 안에서 뿜어져 나오는 <strong>압도적인 카리스마</strong>가 주변의 시선을 사로잡습니다. 코끝이 오똑하고 입술 선이 분명하여 신뢰감과 권위를 동시에 주는 인상입니다. 특히 웃을 때 드러나는 시원한 입매는 평소의 차가운 인상을 단번에 무너뜨리는 <strong>반전 매력 포인트</strong>로 작용하며, 강인한 골격 구조는 나이가 들어도 변치 않는 <strong>중후한 멋</strong>을 선사합니다.",
        personality: "<strong>자신감이 넘치고 독립적인 성향</strong>이 매우 강합니다. 어떤 위기 상황에서도 흔들리지 않는 대담함을 가졌으며, 타고난 통찰력으로 문제의 핵심을 꿰뚫어 봅니다. <strong>리더십을 발휘하여 팀을 이끄는 능력</strong>이 탁월하며, 본인이 정한 목표에 대해서는 타협하지 않는 열정을 보여줍니다. 때로는 독단적으로 보일 수 있으나, 이는 자신의 판단에 대한 깊은 확신에서 비롯된 것이며 <strong>결과로 증명해내는 스타일</strong>입니다.",
        dinoInfo: "백악기 후기 북미 대륙을 지배했던 <strong>'공룡의 왕'</strong>입니다. 몸길이 약 12~13m에 달하며, 지구상에 존재했던 육상 동물 중 <strong>가장 강력한 치악력(약 6톤 이상)</strong>을 가졌습니다. 이는 대형 트럭을 씹어 부술 정도의 힘입니다. 뛰어난 후각과 <strong>입체 시력</strong>을 가지고 있어 먹잇감의 위치를 정확히 파악했으며, 뇌의 크기도 다른 공룡들에 비해 커 <strong>지능적인 사냥꾼</strong>으로 군림했습니다.",
        desc: "최강의 포식자답게 자신감 넘치는 분위기를 가졌습니다. 리더십이 뛰어나고 주변을 압도하는 에너지가 특징입니다." 
    },
    "브라키오사우르스": { 
        emoji: "🦕", 
        tagline: "여유로운 평화주의자 브라키오형", 
        keywords: ["부드러움", "우아함", "포용력", "차분함"],
        celebs: { male: ["정우성", "BTS 진"], female: ["김고은", "박소담"] },
        char: "선한 눈매와 부드러운 인상이 특징인 당신!", 
        faceAnalysis: "브라키오사우르스형은 전체적으로 <strong>둥글고 부드러운 얼굴선</strong>을 가지고 있습니다. 눈망울이 크고 맑아 선하고 순수한 느낌을 주며, 보는 이로 하여금 경계심을 풀게 만드는 <strong>마법 같은 매력</strong>이 있습니다. 인중이 길고 이목구비가 조화롭게 배치되어 있어 평온하고 자비로운 인상을 풍깁니다. 얼굴에 여백의 미가 느껴지며, 특히 옆모습에서 느껴지는 <strong>부드러운 곡선은 우아함</strong>의 정점을 보여줍니다.",
        personality: "<strong>온화하고 포용력이 매우 넓은 성격</strong>입니다. 서두르지 않는 여유로움을 가졌으며, 주변 사람들의 고민을 자기 일처럼 들어주는 <strong>따뜻한 공감 능력</strong>을 소유하고 있습니다. 갈등을 조정하고 화합을 이끌어내는 데 능숙하여 조직 내에서 <strong>평화 중재자 역할</strong>을 톡톡히 해냅니다. 사소한 일에 일희일비하지 않는 대범함과 긴 안목을 가진 지혜로운 영혼의 소유자입니다.",
        dinoInfo: "쥐라기 후기에 서식했던 거대 초식공룡입니다. <strong>앞다리가 뒷다리보다 길어</strong> 높은 곳의 잎을 먹기에 유리한 독특한 신체 구조를 가졌습니다. 목을 길게 뻗으면 높이가 <strong>약 13m</strong>에 달하며, 이는 아파트 4~5층 높이와 맞먹습니다. 거대한 심장이 뇌까지 피를 보내기 위해 매우 강력한 혈압을 가졌을 것으로 추측되는 <strong>평화로운 거인</strong>이었습니다.",
        desc: "거대한 몸집에도 온순했던 브라키오처럼, 포용력이 넓고 차분한 분위기를 풍깁니다. 신뢰감을 주는 인상입니다." 
    },
    "트리케라톱스": { 
        emoji: "🛡️", 
        tagline: "듬직하고 강인한 트리케라형", 
        keywords: ["신뢰감", "책임감", "듬직함", "정직"],
        celebs: { male: ["마동석", "조진웅"], female: ["라미란", "정은지"] },
        char: "단단한 이목구비와 신뢰감 있는 분위기의 당신!", 
        faceAnalysis: "트리케라톱스형은 <strong>이마가 넓고 광대뼈가 발달</strong>하여 입체적이면서도 안정감 있는 인상을 줍니다. 짙은 눈썹과 뚜렷한 콧날은 <strong>강한 의지와 신뢰감</strong>을 상징하며, 전체적으로 듬직하고 믿음직스러운 에너지를 풍깁니다. 얼굴의 골격이 탄탄하여 세월이 흘러도 변함없는 신뢰를 주는 상이며, 특히 정면에서 느껴지는 <strong>단단한 기운</strong>은 상대방에게 큰 안정감을 줍니다.",
        personality: "<strong>책임감이 매우 강하고 성실한 성격</strong>의 표본입니다. 한 번 마음먹은 일은 어떤 고난이 있어도 묵묵히 끝까지 해내는 <strong>끈기와 뚝심</strong>이 있으며, 주변 사람들에게 언제나 기댈 수 있는 든든한 버팀목이 되어줍니다. 정직과 신용을 최우선 가치로 여기며, 화려한 말솜씨보다는 <strong>묵묵한 행동으로 가치를 증명</strong>합니다. 위기의 순간에 가장 빛나는 존재입니다.",
        dinoInfo: "백악기 후기에 살았던 <strong>세 개의 뿔을 가진 초식공룡</strong>입니다. 거대한 프릴과 세 개의 뿔은 천적인 티라노사우루스로부터 자신을 보호하는 <strong>강력한 방패이자 무기</strong>였습니다. 최근 연구에 따르면 뿔과 프릴은 방어뿐만 아니라 동료들 간의 <strong>의사소통이나 과시용</strong>으로도 쓰였을 것으로 보입니다. 몸무게가 최대 12톤에 달하는 거구였습니다.",
        desc: "세 개의 뿔처럼 어떤 고난도 이겨낼 것 같은 굳건한 의지가 느껴지는 상입니다. 정직하고 성실한 매력이 돋보입니다." 
    },
    "벨로키랍토르": { 
        emoji: "🐆", 
        tagline: "날렵하고 스마트한 벨로키형", 
        keywords: ["스마트", "민첩함", "세련미", "지적임"],
        celebs: { male: ["이수혁", "세븐틴 원우"], female: ["블랙핑크 제니", "aespa 카리나"] },
        char: "기민한 눈빛과 세련된 분위기를 가진 당신!", 
        faceAnalysis: "벨로키랍토르형은 얼굴형이 갸름하고 <strong>턱선이 베일 듯 날렵</strong>합니다. 눈매가 가늘고 길어 지적이고 예리한 분위기를 풍기며, 입꼬리가 살짝 올라가 있어 <strong>자신감 넘치는 매력</strong>을 줍니다. 피부가 깨끗하고 이목구비가 조화롭게 배치된 <strong>트렌디한 스타일</strong>입니다. 무표정일 때는 차갑고 지적인 느낌을 주지만, 집중할 때의 눈빛은 누구보다 뜨겁게 타오르는 열정을 담고 있습니다.",
        personality: "<strong>상황 판단이 매우 빠르고 영리하며 재치</strong>가 넘치는 성격입니다. 효율성을 최우선으로 생각하며 새로운 환경에 적응하는 능력이 타의 추종을 불허합니다. <strong>개성이 뚜렷하고 세련된 감각</strong>을 추구하여 유행을 선도하는 리더가 될 가능성이 높습니다. 복잡한 문제를 단순하게 해결하는 능력이 탁월하며, 자신의 사람들에게는 의외로 <strong>헌신적이고 충직한 면모</strong>를 보여줍니다.",
        dinoInfo: "백악기 후기에 살았던 작지만 치명적인 육식공룡입니다. 실제 크기는 칠면조 정도로 작았지만, <strong>지능이 매우 높고 무리 지어 전략적인 사냥</strong>을 했습니다. 뒷발의 <strong>거대한 갈고리 발톱</strong>은 먹잇감의 급소를 정확히 타격하는 무기였습니다. 민첩한 몸놀림과 뛰어난 균형 감각을 갖춘 백악기의 진정한 <strong>지능형 암살자</strong>였습니다.",
        desc: "영리하고 민첩했던 벨로키처럼 두뇌 회전이 빠르고 세련된 이미지를 가졌습니다. 개성 있고 현대적인 매력이 특징입니다." 
    },
    "스테고사우르스": { 
        emoji: "🎍", 
        tagline: "차분하고 정교한 스테고형", 
        keywords: ["정갈함", "꼼꼼함", "체계적", "신비로움"],
        celebs: { male: ["차은우", "박보검"], female: ["임윤아", "신세경"] },
        char: "차분한 표정과 정갈한 이미지가 돋보이는 당신!", 
        faceAnalysis: "스테고사우르스형은 <strong>정갈한 대칭형 얼굴</strong>을 가지고 있어 고전적인 미인/미남형이 많습니다. 눈빛이 깊고 차분하며, 감정의 기복이 겉으로 크게 드러나지 않아 <strong>신비롭고 기품 있는 느낌</strong>을 줍니다. 전체적인 실루엣이 단정하고 깔끔하여 <strong>세심하고 꼼꼼한 성격</strong>이 외모에서 그대로 묻어납니다. 정돈된 아름다움을 지닌 스타일입니다.",
        personality: "<strong>신중하고 자기 관리에 매우 철저한 완벽주의자</strong> 성향을 가졌습니다. 화려한 겉치레보다는 내실을 기하는 것을 좋아하며, 자신만의 확고한 가치관과 규칙에 따라 <strong>정교하게 설계된 삶</strong>을 선호합니다. 조용해 보일 수 있으나 내면에는 누구보다 강한 고집과 주관을 품고 있습니다. 말보다는 실천으로 자신의 신념을 지켜나가는 <strong>고결한 성품</strong>의 소유자입니다.",
        dinoInfo: "쥐라기 후기에 서식한 <strong>지붕 도마뱀</strong>입니다. 등의 솟은 골판들은 <strong>체온 조절이나 천적에게 위협</strong>을 가하는 용도였습니다. 꼬리 끝의 <strong>네 개의 긴 가시</strong>는 육식공룡의 공격을 막아내는 치명적인 무기였습니다. 몸집에 비해 뇌가 매우 작아 단순해 보일 수 있지만, 그만큼 본능에 충실하고 효율적인 생존 전략을 가졌습니다.",
        desc: "등의 골판처럼 규칙적이고 정교한 매력을 가졌습니다. 조용하지만 내실이 강하며 자기 관리에 철저한 스타일입니다." 
    },
    "프테라노돈": { 
        emoji: "🦅", 
        tagline: "자유로운 영혼 프테라형", 
        keywords: ["자유", "활기", "추진력", "낙천적"],
        celebs: { male: ["주지훈", "강동원"], female: ["김서형", "배두나"] },
        char: "시원시원한 이목구비와 자유로운 분위기의 당신!", 
        faceAnalysis: "프테라노돈형은 <strong>가로로 긴 눈매와 시원하게 뻗은 콧날</strong>이 매력적입니다. 웃을 때 입매가 시원스럽게 벌어지며 주변 사람들에게 <strong>긍정적이고 밝은 에너지</strong>를 전파합니다. 얼굴에 그늘이 없고 맑은 기운이 돌아 활동적이고 진취적인 기상이 돋보이는 인상입니다. 특히 턱선에서 어깨로 이어지는 선이 시원하게 뻗어 있어 <strong>시각적인 해방감</strong>을 줍니다.",
        personality: "<strong>낙천적이고 모험을 즐기며 자유를 사랑하는 성격</strong>입니다. 구속받는 것을 싫어하며, 자신만의 창의적인 꿈을 향해 거침없이 나아가는 <strong>엄청난 추진력</strong>을 가지고 있습니다. 사교성이 매우 좋아 처음 보는 사람과도 금방 친해집니다. 현실에 안주하기보다는 항상 <strong>더 높은 곳, 더 넓은 세상</strong>을 향해 날갯짓하는 영원한 청춘의 영혼을 가졌습니다.",
        dinoInfo: "백악기 후기 하늘을 지배했던 <strong>거대 익룡</strong>입니다. 날개 편 길이가 최대 7~10m에 달하지만, 뼈의 내부가 비어 있어 <strong>몸무게는 의외로 가벼웠습니다.</strong> 머리 뒤쪽의 긴 볏은 비행 시 방향을 잡는 키 역할을 하거나 성별을 구분하는 용도로 쓰였습니다. 거대한 날개로 바다 위를 활공하던 <strong>고대 하늘의 진정한 주인</strong>이었습니다.",
        desc: "하늘을 누비는 프테라노돈처럼 틀에 얽매이지 않는 매력을 가졌습니다. 활동적이며 낙천적인 에너지를 전달합니다." 
    },
    "파라사우롤로포스": { 
        emoji: "🎵", 
        tagline: "예술적 감각의 파라사우롤형", 
        keywords: ["예술가", "감수성", "독창적", "섬세함"],
        celebs: { male: ["이종석", "남주혁"], female: ["아이유", "태연"] },
        char: "부드러운 곡선미와 우아한 분위기를 지닌 당신!", 
        faceAnalysis: "파라사우롤로포스형은 얼굴의 모든 선이 <strong>유려하고 매끄러운 곡선</strong>을 이루고 있습니다. 특히 옆모습이 매우 우아하며, 차분하면서도 왠지 모를 <strong>신비로운 아우라</strong>를 풍깁니다. 눈빛에 깊은 감수성이 담겨 있어 <strong>예술가적인 분위기</strong>가 물씬 느껴지는 상입니다. 보면 볼수록 매료되는 은근한 아름다움을 지닌 스타일입니다.",
        personality: "<strong>감수성이 매우 풍부하고 창의력이 뛰어난 예술가 타입</strong>입니다. 자신만의 독창적인 방식으로 세상과 소통하는 것을 즐기며, 주변의 감정 변화를 예민하게 포착하는 <strong>섬세한 배려심</strong>을 가지고 있습니다. 조용히 자신의 내면에 집중할 수 있는 환경에서 능력을 발휘하며, 독보적인 취향과 안목을 가지고 자신만의 스타일을 구축해 나갑니다.",
        dinoInfo: "백악기 후기 초식공룡으로 머리 뒤로 길게 뻗은 <strong>관 모양의 볏</strong>이 특징입니다. 이 볏은 속이 비어 있는 <strong>공명실 역할</strong>을 하여, 트럼펫과 같은 아주 낮고 웅장한 소리를 내어 동료들과 교신했습니다. 소리를 통해 감정을 표현하고 정보를 전달했던, 공룡계의 진정한 <strong>음악가이자 커뮤니케이터</strong>였습니다.",
        desc: "머리 볏으로 소리를 냈던 이들처럼 예술적 감각과 표현력이 뛰어납니다. 독특하고 신비로운 매력이 있습니다." 
    },
    "딜로포사우르스": { 
        emoji: "🦎", 
        tagline: "화려하고 신비로운 딜로포형", 
        keywords: ["화려함", "반전매력", "개성", "유니크"],
        celebs: { male: ["육성재", "지코"], female: ["마마무 화사", "(여자)아이들 소연"] },
        char: "화려한 분위기와 개성 넘치는 외모의 당신!", 
        faceAnalysis: "딜로포사우르스형은 <strong>이목구비가 매우 화려하고 입체감</strong>이 뚜렷합니다. 특히 눈썹 뼈와 광대 라인이 세련되게 발달하여 무표정일 때는 차갑고 도도해 보이지만, 웃을 때는 <strong>해맑은 반전 매력</strong>을 선사합니다. 한 번 마주치면 잊히지 않는 <strong>강렬한 잔상</strong>을 남기는 매혹적인 인상이며, 수많은 사람 속에서도 단번에 눈에 띄는 주인공 상입니다.",
        personality: "<strong>신비롭고 개성이 매우 강하여</strong> 타인의 시선보다는 자신의 만족을 중요하게 생각합니다. 남들이 가지 않는 길을 개척하는 것을 즐기며, 어떤 분야에서든 자신만의 <strong>독특한 색깔</strong>을 입힙니다. 결정적인 순간에는 폭발적인 에너지와 열정을 보여주는 <strong>외유내강형</strong>입니다. 자신만의 세계관이 확고하며 그 속에서 무한한 상상력을 펼칩니다.",
        dinoInfo: "쥐라기 전기에 살았던 육식공룡으로 머리 꼭대기에 나란히 솟은 <strong>두 개의 부채꼴 모양 볏</strong>이 특징입니다. 실제로는 몸길이 약 6~7m에 달하는 쥐라기 초기의 가장 큰 육식공룡 중 하나였습니다. 날카로운 이빨은 사냥하기에 적합했으며, 매우 <strong>민첩하고 우아하게 움직였을 것</strong>으로 추정되는 개성 넘치는 공룡입니다.",
        desc: "독특한 볏을 가졌던 딜로포처럼 남다른 개성을 소유하고 있습니다. 평소엔 조용하다가도 반전 매력을 보여줍니다." 
    },
    "파키케팔로사우르스": { 
        emoji: "🥚", 
        tagline: "강단 있는 승부사 파키케팔형", 
        keywords: ["강직함", "끈기", "정직", "에너자이저"],
        celebs: { male: ["송중기", "김수현"], female: ["김혜수", "김태리"] },
        char: "강직한 눈빛과 흔들림 없는 인상을 가진 당신!", 
        faceAnalysis: "파키케팔로사우르스형은 <strong>이마가 도톰하고 턱 끝이 야무지게 다물어져</strong> 있어 강한 생활력을 느끼게 합니다. 눈매에 힘이 있고 시선이 곧아 <strong>정직하고 신념이 확고한 느낌</strong>을 줍니다. 어떤 어려움에도 굴하지 않고 <strong>정면 돌파</strong>할 것 같은 단단한 의지가 외모에서 그대로 드러나며, 신뢰와 용맹함을 상징하는 상입니다.",
        personality: "<strong>승부욕이 매우 강하고 목표 지향적인 성격</strong>입니다. 한 번 시작한 일은 결과가 나올 때까지 멈추지 않는 <strong>끈기와 추진력</strong>을 보유하고 있습니다. 장애물을 만나도 우회하기보다는 정면으로 맞서 해결하는 용기 있는 성격이며, 솔직 담백하고 뒤끝이 없는 성품으로 주변 사람들에게 <strong>시원시원한 인상</strong>을 심어줍니다.",
        dinoInfo: "백악기 후기에 서식한 <strong>'두꺼운 머리 도마뱀'</strong>입니다. 머리 꼭대기 뼈가 <strong>약 25cm 두께의 돔 형태</strong>로 단단하게 발달해 있었으며, 이를 이용해 경쟁자들과 머리를 맞대며 서열 싸움을 하거나 자신을 방어했습니다. 끈기 넘치는 도전 정신의 상징과도 같은 공룡으로 알려져 있습니다.",
        desc: "박치기 왕답게 추진력이 좋고 에너지가 넘칩니다. 한 번 결심한 일은 끝까지 해내는 강한 정신력을 보여줍니다." 
    },
    "스피노사우르스": { 
        emoji: "🐊", 
        tagline: "압도적 포스의 스피노형", 
        keywords: ["시크함", "세련미", "다재다능", "장악력"],
        celebs: { male: ["이준기", "유아인"], female: ["김다미", "정호연"] },
        char: "압도적인 분위기와 시크한 매력이 넘치는 당신!", 
        faceAnalysis: "스피노사우르스형은 얼굴이 길고 <strong>이지적인 느낌을 주는 세련된 골격</strong>의 소유자입니다. 콧날이 날카롭고 눈매가 깊어 <strong>고독하면서도 치명적인 섹시함</strong>을 풍기며, 도시적이고 현대적인 인상의 정석입니다. 무심한 듯 툭 던지는 시선 하나만으로도 <strong>공간의 분위기를 장악하는 힘</strong>이 있으며, 어떤 스타일도 모델처럼 소화해내는 세련된 아우라를 가졌습니다.",
        personality: "<strong>적응력이 매우 뛰어나고 다재다능한 팔방미인</strong>입니다. 겉으로는 차가워 보일 수 있으나, 자신이 가치를 두는 일에 대해서는 누구보다 <strong>뜨거운 집념과 열정</strong>을 보여줍니다. 독립적인 생활을 즐기며 스스로 길을 개척해 나가는 것을 선호합니다. 냉철한 분석력과 유연한 사고방식을 동시에 갖춘 <strong>효율적인 전략가</strong>입니다.",
        dinoInfo: "백악기 중기에 살았던 <strong>사상 최대의 포식자</strong>입니다. 등의 <strong>거대한 돛</strong>은 체온을 조절하거나 자신을 더 커 보이게 하는 용도였습니다. 악어를 닮은 주둥이로 <strong>물속과 육지를 오가며 사냥</strong>을 했던 다재다능한 포식자였으며, 공룡 진화 역사상 가장 독특한 형태를 가진 최강자 중 하나였습니다.",
        desc: "수륙양용 최강자였던 스피노처럼 다양한 환경에 잘 적응하며 세련된 카리스마를 풍깁니다. 시크한 멋이 특징입니다." 
    },
    "안킬로사우르스": { 
        emoji: "🔨", 
        tagline: "철벽 방어 순정파 안킬로형", 
        keywords: ["따뜻함", "한결같음", "내실", "든든함"],
        celebs: { male: ["김종국", "강호동"], female: ["이영자", "박보영"] },
        char: "단단하고 듬직한 체격과 인상을 가진 당신!", 
        faceAnalysis: "안킬로사우르스형은 하관이 안정적으로 발달하고 전체적으로 <strong>균형 잡힌 얼굴형</strong>을 가졌습니다. 눈매가 살짝 처져 있어 <strong>편안함과 친근함</strong>을 주며, 웃을 때 생기는 볼살은 보호 본능을 자극합니다. 입술을 굳게 다물면 어떤 풍파에도 흔들리지 않을 <strong>단단한 내공</strong>이 느껴지는, 알면 알수록 깊이 있는 인상입니다.",
        personality: "<strong>내면이 매우 따뜻하고 한 번 맺은 인연을 끝까지 책임지는 순정파</strong>입니다. 겉으로는 무뚝뚝해 보일 수 있으나, 속마음은 누구보다 여리고 정이 많아 주변을 세심하게 챙깁니다. 자신을 과시하기보다는 뒤에서 묵묵히 역할을 수행하며, 위기의 순간에 가장 먼저 앞장서는 <strong>진정한 '겉강속촉' 스타일</strong>입니다.",
        dinoInfo: "백악기 후기의 대표적인 <strong>장갑 공룡</strong>입니다. 몸 전체가 골판과 가시로 뒤덮여 있어 <strong>'살아있는 탱크'</strong>라는 별명을 가졌습니다. 꼬리 끝의 <strong>단단한 곤봉</strong>은 티라노사우루스의 다리뼈조차 산산조각 낼 수 있는 무기였습니다. 주로 식물을 먹으며 평화롭게 지냈던 <strong>강력한 수비형 공룡</strong>이었습니다.",
        desc: "갑옷 공룡처럼 겉은 강해 보이지만 속은 따뜻한 '겉강속촉' 스타일입니다. 주변 사람을 잘 챙기는 든든한 존재입니다." 
    },
    "테리지노사우르스": { 
        emoji: "💅", 
        tagline: "개성 만점 예술가 테리지노형", 
        keywords: ["아방가르드", "유니크", "섬세함", "주관"],
        celebs: { male: ["샤이니 태민", "유아인"], female: ["서예지", "김옥빈"] },
        char: "섬세한 눈썰미와 독특한 분위기의 당신!", 
        faceAnalysis: "테리지노사우르스형은 <strong>눈매가 날카로운 듯하면서도 섬세한 감각</strong>이 깃들어 있습니다. 자신만의 독특한 스타일링이 매우 잘 어울리며, 묘하고 신비로운 분위기를 풍겨 사람들의 호기심을 자극합니다. 얼굴의 모든 선이 하나의 <strong>예술 작품처럼 조화롭게 배치된 개성파</strong> 스타일로, 평범함을 거부하는 매력을 지녔습니다.",
        personality: "<strong>예술적 감각이 매우 탁월하고 세상을 바라보는 시각이 독창적</strong>인 인물입니다. 섬세하고 예민한 감수성을 가졌으며, 타인의 평가보다는 <strong>자신만의 가치관</strong>을 중요하게 생각합니다. 창의적인 아이디어가 끊임없이 솟아나며, 고정관념의 틀을 깨고 새로운 패러다임을 제시하는 <strong>시대를 앞서가는 기질</strong>이 충만합니다.",
        dinoInfo: "백악기 후기에 살았던 아주 기이한 형태의 공룡입니다. 가장 큰 특징은 앞발에 달린 <strong>길이 1m 이상의 거대한 낫 모양 발톱</strong>입니다. 이 발톱은 나뭇가지를 끌어당겨 잎을 먹거나 자신을 보호하는 데 쓰였습니다. 공룡 역사상 가장 <strong>독특하고 미스터리한 존재</strong> 중 하나로 꼽히는 개성 넘치는 공룡입니다.",
        desc: "긴 발톱이 특징인 테리지노처럼 자신만의 독보적인 스타일을 추구합니다. 창의적이고 예술적인 면모가 돋보입니다." 
    },
    "갈리미무스": { 
        emoji: "🏃", 
        tagline: "에너자이저 갈리미무스형", 
        keywords: ["동안", "비타민", "사교성", "유쾌함"],
        celebs: { male: ["EXO 백현", "세븐틴 호시"], female: ["트와이스 나연", "최유정"] },
        char: "맑은 눈망울과 생기 넘치는 에너지를 가진 당신!", 
        faceAnalysis: "갈리미무스형은 <strong>눈이 동그랗고 유리알처럼 맑으며</strong> 얼굴형이 작고 갸름한 <strong>동안형의 정석</strong>입니다. 항상 생기가 넘치고 눈동자가 반짝거려 주변 사람들까지 기분 좋게 만드는 <strong>'인간 비타민'</strong> 같은 매력이 있습니다. 표정이 풍부하고 리액션이 좋아 어디서나 사랑받으며, 웃을 때의 모습이 매우 사랑스러운 인상입니다.",
        personality: "<strong>매우 밝고 활동적이며 무한한 긍정 에너지</strong>를 발산하는 성격입니다. 호기심이 많아 새로운 세상을 탐험하는 것을 즐기며, 빠른 상황 판단력과 행동력으로 목표에 도달합니다. <strong>사교성이 좋아</strong> 어떤 집단에서도 금방 분위기 메이커로 자리 잡으며, 특유의 유연함으로 주변에 활력을 불어넣어 줍니다.",
        dinoInfo: "백악기 후기 몽골에서 발견된 <strong>'닭을 닮은 공룡'</strong>입니다. 타조와 비슷한 외형으로, 엄청난 속도로 달릴 수 있었던 <strong>공룡계의 단거리 육상선수</strong>였습니다. 이빨이 없는 부리로 다양한 먹이를 먹었으며, 큰 눈으로 사방을 경계하며 빠른 속도로 천적을 따돌리던 <strong>백악기의 날렵한 질주자</strong>였습니다.",
        desc: "빠르게 달렸던 갈리미무스처럼 활기차고 경쾌한 매력을 가졌습니다. 주변 분위기를 밝게 만드는 인간 비타민입니다." 
    },
    "코리토사우르스": { 
        emoji: "🧢", 
        tagline: "단정하고 깔끔한 코리토형", 
        keywords: ["모범생", "신뢰", "단정함", "매너"],
        celebs: { male: ["임시완", "박해일"], female: ["한효주", "이보영"] },
        char: "정갈한 얼굴선과 단정한 분위기의 당신!", 
        faceAnalysis: "코리토사우르스형은 <strong>이마 라인이 매끄럽고 두상이 매우 예뻐서</strong> 단정하고 지적인 인상을 줍니다. 항상 정돈되어 있는 이미지는 보는 이에게 <strong>깊은 신뢰감</strong>을 주며, 어떤 상황에서도 품위를 잃지 않는 기품 있는 스타일입니다. 이목구비의 배치가 매우 안정적이며 <strong>정갈한 분위기</strong>가 특징인 상입니다.",
        personality: "<strong>규칙과 질서를 중시하며 예의가 매우 바른 모범생 타입</strong>입니다. 일 처리가 꼼꼼하고 완벽주의적인 성향이 있어 전폭적인 신뢰를 받습니다. <strong>논리적이고 객관적인 사고방식</strong>을 가졌으며, 화려하게 자신을 드러내기보다는 주어진 역할에 최선을 다합니다. 사려 깊은 매너를 갖춘 <strong>신뢰의 아이콘</strong>입니다.",
        dinoInfo: "백악기 후기에 살았던 초식공룡으로 머리 위의 <strong>반원 모양의 헬멧 같은 볏</strong>이 특징입니다. 이 볏을 통해 복잡한 소리를 만들어내어 <strong>무리 간의 정보를 교환</strong>하거나 위험을 알렸습니다. 거대한 무리를 지어 생활하며 체계적인 사회성을 보여주었던, <strong>질서 정연한 백악기의 신사</strong>였습니다.",
        desc: "헬멧 모양 볏처럼 정돈되고 깔끔한 이미지를 선호합니다. 예의 바르고 단정한 모습이 타인에게 호감을 줍니다." 
    },
    "마이아사우라": { 
        emoji: "🤱", 
        tagline: "다정한 배려왕 마이아형", 
        keywords: ["자애로움", "공감", "따스함", "배려"],
        celebs: { male: ["지진희", "유준상"], female: ["김희애", "문소리"] },
        char: "선하고 따뜻한 눈빛이 매력적인 당신!", 
        faceAnalysis: "마이아사우라형은 <strong>눈꼬리가 살짝 내려가 있고 눈망울이 촉촉</strong>하여 보는 이의 마음을 녹이는 자애로운 인상을 가졌습니다. 얼굴 전체에서 <strong>온화하고 따뜻한 기운</strong>이 뿜어져 나오며, 누구나 쉽게 다가와 마음을 터놓게 만드는 포근한 분위기가 특징입니다. 사람을 기분 좋게 만드는 <strong>선한 에너지</strong>가 얼굴 가득 담겨 있는 상입니다.",
        personality: "<strong>공감 능력이 매우 탁월하고 희생정신이 강한 따뜻한 성품</strong>의 소유자입니다. 남을 먼저 생각하며, 주변 사람들의 작은 변화도 놓치지 않고 <strong>세심하게 배려</strong>합니다. 사람들을 돌보고 육성하는 것에 행복을 느끼며, 특유의 따스함으로 사람들의 마음을 녹여주는 <strong>진정한 힐러(Healer) 타입</strong>입니다.",
        dinoInfo: "백악기 후기에 서식했던 초식공룡으로, <strong>'좋은 엄마 도마뱀'</strong>이라는 이름의 유래가 되었습니다. 새끼가 태어날 때까지 알을 보호하고 태어난 후에도 극진히 보살폈던 <strong>최초의 모성애 공룡</strong>입니다. 거대한 무리를 지어 이동하며 <strong>공동 육아</strong>를 했던 사회성이 매우 높은 공룡이었습니다.",
        desc: "착한 어머니 공룡처럼 다정다감하고 공감 능력이 뛰어납니다. 주변을 편안하게 만드는 포근한 매력이 있습니다." 
    },
    "알로사우르스": { 
        emoji: "⚔️", 
        tagline: "강인한 승부사 알로사우르스형", 
        keywords: ["용맹", "결단력", "카리스마", "의리"],
        celebs: { male: ["장혁", "소지섭"], female: ["이하늬", "김혜수"] },
        char: "카리스마 넘치는 눈빛과 당당한 풍채를 가진 당신!", 
        faceAnalysis: "알로사우르스형은 <strong>눈썹 뼈가 약간 돌출되어 있어 눈매가 매우 깊고 강렬</strong>한 인상을 줍니다. 얼굴의 골격이 당당하게 발달하여 <strong>용맹하고 기품 있는 카리스마</strong>를 풍기며, 시선이 예리하고 턱 끝이 야무지게 다물어져 있어 결단력이 느껴집니다. 가만히 서 있는 것만으로도 <strong>주변을 압도하는 위엄</strong>이 느껴지는 리더의 상입니다.",
        personality: "<strong>승부욕이 매우 강하고 도전을 두려워하지 않는 용맹한 개척자</strong>입니다. 현실적인 감각이 뛰어나며 상황을 객관적으로 분석하여 해결책을 찾아냅니다. 겉으로는 강해 보일 수 있으나 내면에는 동료를 지키려는 <strong>뜨거운 의리와 책임감</strong>이 넘칩니다. 어떤 난관도 자신만의 결단력으로 헤쳐 나가는 <strong>신뢰할 수 있는 리더</strong>입니다.",
        dinoInfo: "쥐라기 후기 북미 대륙 생태계의 <strong>최상위 포식자</strong>입니다. 눈 위에 솟은 한 쌍의 볏이 특징이며, 위턱을 도끼처럼 사용하여 사냥하는 독특한 기술을 가졌습니다. 거대 초식공룡들을 사냥했던 <strong>쥐라기의 진정한 지배자</strong>로 군림하며 가장 번성했던 대형 육식공룡 중 하나였습니다.",
        desc: "쥐라기의 지배자라 불리는 알로사우르스처럼, 뛰어난 판단력과 추진력을 갖춘 리더 스타일입니다. 경쟁을 두려워하지 않는 강한 의지가 매력입니다." 
    }
};

const MODEL_URL = "https://teachablemachine.withgoogle.com/models/8i6Bs-fh1/";
let model, maxPredictions;

// DOM 요소들
const sections = {
    start: document.getElementById('start-section'),
    upload: document.getElementById('upload-section'),
    loading: document.getElementById('loading-section'),
    result: document.getElementById('result-section'),
    blog: document.getElementById('blog-section'),
    detail: document.getElementById('dino-detail-section')
};

const dinoArticle = document.getElementById('dino-article');
const backToListBtn = document.getElementById('back-to-list');
const dinoGrid = document.getElementById('dino-info-grid');
const moreInfoBtn = document.getElementById('more-info-btn');

// 섹션 전환 유틸리티
function showOnlySection(targetName) {
    Object.keys(sections).forEach(name => {
        if (name === targetName) {
            sections[name].classList.remove('hidden');
        } else {
            sections[name].classList.add('hidden');
        }
    });
}

// 1. 공룡 도감 그리드 생성
function initBlog() {
    dinoGrid.innerHTML = '';
    Object.keys(DINO_DATA).forEach(key => {
        const data = DINO_DATA[key];
        const card = document.createElement('div');
        card.className = 'dino-info-card';
        card.innerHTML = `
            <div class="dino-info-header">
                <span class="dino-info-title">${key}</span>
                <span class="dino-info-emoji">${data.emoji}</span>
            </div>
            <div class="dino-info-body">
                <p class="dino-info-char">${data.char}</p>
                <p style="margin-top: 12px; font-weight: bold; color: var(--primary-color);">블로그 읽기 →</p>
            </div>
        `;
        card.addEventListener('click', () => {
            window.location.hash = `dino/${encodeURIComponent(key)}`;
        });
        dinoGrid.appendChild(card);
    });
}

// 상세 페이지 표시 함수
function showDinoDetail(key) {
    const normalizedKey = decodeURIComponent(key);
    let data = DINO_DATA[normalizedKey];

    // Parasaurolophus 매칭 오류 해결을 위한 특수 처리
    if (!data && (normalizedKey.toLowerCase().includes("parasaurolophus") || normalizedKey.includes("파라사우롤"))) {
        data = DINO_DATA["파라사우롤로포스"];
    }

    if (!data) {
        console.error("데이터 없음:", normalizedKey);
        window.location.hash = '';
        return;
    }

    showOnlySection('detail');

    // 키워드 태그 생성
    const keywordHtml = data.keywords.map(kw => `<span class="keyword-tag">#${kw}</span>`).join(' ');

    // 연예인 섹션 생성
    const celebHtml = `
        <div class="celeb-section">
            <h4>🎭 이 공룡상을 가진 대표 연예인</h4>
            <div class="celeb-list">
                <div class="celeb-item"><strong>MALE:</strong> ${data.celebs.male.join(', ')}</div>
                <div class="celeb-item"><strong>FEMALE:</strong> ${data.celebs.female.join(', ')}</div>
            </div>
        </div>
    `;

    dinoArticle.innerHTML = `
        <header class="detail-header">
            <div class="detail-emoji">${data.emoji}</div>
            <p class="detail-tagline">${data.tagline}</p>
            <h2 class="detail-title">${normalizedKey.includes("Parasaurolophus") ? "파라사우롤로포스" : normalizedKey}</h2>
            <div class="keyword-container">${keywordHtml}</div>
        </header>
        <div class="detail-content">
            <div class="detail-section">
                <h4>✨ 얼굴형 특징 분석</h4>
                <p>${data.faceAnalysis}</p>
            </div>
            <div class="detail-section">
                <h4>🧠 성격 및 분위기</h4>
                <p>${data.personality}</p>
            </div>
            <div class="detail-section">
                <h4>📜 공룡 백과사전</h4>
                <p>${data.dinoInfo}</p>
            </div>
            ${celebHtml}
            <div class="detail-footer">
                <p>※ 이 분석은 인공지능이 얼굴의 전반적인 분위기와 골격 및 눈매를 바탕으로 공룡의 특징과 매칭한 결과입니다. 재미로 즐겨주세요!</p>
            </div>
        </div>
    `;
    window.scrollTo(0, 0);
}

// 해시 라우팅 처리
function handleRouting() {
    const hash = window.location.hash;
    if (hash.startsWith('#dino/')) {
        const key = hash.replace('#dino/', '');
        showDinoDetail(key);
    } else {
        // 상세 페이지 숨기기
        sections.detail.classList.add('hidden');
        
        // 블로그 목록은 항상 표시
        sections.blog.classList.remove('hidden');

        // 상단 테스트 섹션은 항상 시작 화면으로 초기화
        sections.upload.classList.add('hidden');
        sections.loading.classList.add('hidden');
        sections.result.classList.add('hidden');
        sections.start.classList.remove('hidden');
        
        // 결과 데이터 초기화
        const resultMain = document.getElementById('result-main');
        if (resultMain) resultMain.innerHTML = '';
    }
}

window.onhashchange = handleRouting;
backToListBtn.onclick = () => window.location.hash = '#blog';

// '테스트 하러 가기' 버튼 로직 추가
document.querySelectorAll('.go-to-test-btn').forEach(btn => {
    btn.onclick = () => {
        // 결과창 내용 초기화
        const resultMain = document.getElementById('result-main');
        if (resultMain) resultMain.innerHTML = '';
        window.location.hash = ''; 
        window.scrollTo(0, 0);
    };
});

// 2. AI 모델 로드 및 이벤트 설정
async function initModel() {
    if (model) return;
    try {
        const modelURL = MODEL_URL + "model.json";
        const metadataURL = MODEL_URL + "metadata.json";
        model = await tmImage.load(modelURL, metadataURL);
        maxPredictions = model.getTotalClasses();
    } catch (e) {
        console.error("모델 로드 실패:", e);
    }
}

document.getElementById('start-btn').onclick = () => {
    showOnlySection('upload');
    initModel();
};

const restartBtn = document.getElementById('restart-btn');
restartBtn.onclick = () => {
    const resultMain = document.getElementById('result-main');
    if (resultMain) resultMain.innerHTML = '';
    window.location.hash = '';
    showOnlySection('start');
    sections.blog.classList.remove('hidden');
};

// --- 이미지 업로드 및 분석 로직 ---
async function handleImage(source) {
    showOnlySection('loading');
    let img;
    if (source instanceof File) {
        img = await new Promise((res) => {
            const r = new FileReader();
            r.onload = (e) => {
                const i = new Image();
                i.onload = () => res(i);
                i.src = e.target.result;
            };
            r.readAsDataURL(source);
        });
    } else { img = source; }

    await initModel();
    const prediction = await model.predict(img);
    prediction.sort((a, b) => b.probability - a.probability);
    showResult(prediction);
}

function showResult(prediction) {
    showOnlySection('result');
    sections.blog.classList.remove('hidden');

    const topMatch = prediction[0];
    const rawName = topMatch.className;
    
    // 모델의 클래스 명과 DINO_DATA 키 매칭 강화
    let dinoKey = Object.keys(DINO_DATA).find(key => key === rawName);
    
    if (!dinoKey) {
        if (rawName.toLowerCase().includes("parasaurolophus")) dinoKey = "파라사우롤로포스";
        else dinoKey = rawName; 
    }

    const topDino = DINO_DATA[dinoKey] || { emoji: "❔", tagline: "신비로운 공룡", char: "특별한 인상을 가진 당신!", desc: "데이터 분석 중입니다." };

    document.getElementById('result-main').innerHTML = `
        <div class="result-main-card">
            <div class="result-emoji">${topDino.emoji}</div>
            <p class="result-tagline">${topDino.tagline}</p>
            <h2 class="result-name">${dinoKey}</h2>
            <p class="result-desc">${topDino.char}</p>
            <p style="margin-top: 15px;">${topDino.desc}</p>
        </div>
    `;

    // 버튼 링크 업데이트
    if (moreInfoBtn) {
        moreInfoBtn.href = `#dino/${encodeURIComponent(dinoKey)}`;
    }

    const top3List = document.getElementById('top-3-list');
    top3List.innerHTML = '';
    for (let i = 0; i < Math.min(3, prediction.length); i++) {
        const p = prediction[i];
        const prob = Math.round(p.probability * 100);
        const item = document.createElement('div');
        item.className = 'top-3-item';
        item.innerHTML = `<div class="top-3-label">${p.className}</div><div class="progress-bar-bg"><div class="progress-bar-fill" style="width: ${prob}%"></div></div><div class="top-3-percent">${prob}%</div>`;
        top3List.appendChild(item);
    }
}

// 기타 이벤트 바인딩
const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');
const webcamBtn = document.getElementById('webcam-btn');
const webcamElement = document.getElementById('webcam');
const webcamContainer = document.getElementById('webcam-container');
const captureBtn = document.getElementById('capture-btn');

dropZone.onclick = () => fileInput.click();
fileInput.onchange = (e) => e.target.files.length > 0 && handleImage(e.target.files[0]);

webcamBtn.onclick = async () => {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        webcamElement.srcObject = stream;
        webcamContainer.classList.remove('hidden');
        webcamBtn.classList.add('hidden');
    } catch (err) {
        alert("카메라를 켤 수 없습니다.");
    }
};

captureBtn.onclick = () => {
    const canvas = document.getElementById('canvas');
    canvas.width = webcamElement.videoWidth;
    canvas.height = webcamElement.videoHeight;
    canvas.getContext('2d').drawImage(webcamElement, 0, 0);
    const stream = webcamElement.srcObject;
    if (stream) stream.getTracks().forEach(track => track.stop());
    handleImage(canvas);
};

window.onload = () => {
    initBlog();
    handleRouting();
};
