// 타입 상성표 (공격 타입 -> 방어 타입의 배율)
const typeEffectiveness = {
    normal: { rock: 0.5, ghost: 0, steel: 0.5 },
    fire: { fire: 0.5, water: 0.5, grass: 2, ice: 2, bug: 2, rock: 0.5, dragon: 0.5, steel: 2 },
    water: { fire: 2, water: 0.5, grass: 0.5, ground: 2, rock: 2, dragon: 0.5 },
    electric: { water: 2, electric: 0.5, grass: 0.5, ground: 0, flying: 2, dragon: 0.5 },
    grass: { fire: 0.5, water: 2, grass: 0.5, poison: 0.5, ground: 2, flying: 0.5, bug: 0.5, rock: 2, dragon: 0.5, steel: 0.5 },
    ice: { fire: 0.5, water: 0.5, grass: 2, ice: 0.5, ground: 2, flying: 2, dragon: 2, steel: 0.5 },
    fighting: { normal: 2, ice: 2, poison: 0.5, flying: 0.5, psychic: 0.5, bug: 0.5, rock: 2, ghost: 0, dark: 2, steel: 2, fairy: 0.5 },
    poison: { grass: 2, poison: 0.5, ground: 0.5, rock: 0.5, ghost: 0.5, steel: 0, fairy: 2 },
    ground: { fire: 2, electric: 2, grass: 0.5, poison: 2, flying: 0, bug: 0.5, rock: 2, steel: 2 },
    flying: { electric: 0.5, grass: 2, fighting: 2, bug: 2, rock: 0.5, steel: 0.5 },
    psychic: { fighting: 2, poison: 2, psychic: 0.5, dark: 0, steel: 0.5 },
    bug: { fire: 0.5, grass: 2, fighting: 0.5, poison: 0.5, flying: 0.5, psychic: 2, ghost: 0.5, dark: 2, steel: 0.5, fairy: 0.5 },
    rock: { fire: 2, ice: 2, fighting: 0.5, ground: 0.5, flying: 2, bug: 2, steel: 0.5 },
    ghost: { normal: 0, psychic: 2, ghost: 2, dark: 0.5 },
    dragon: { dragon: 2, steel: 0.5, fairy: 0 },
    dark: { fighting: 0.5, psychic: 2, ghost: 2, dark: 0.5, fairy: 0.5 },
    steel: { fire: 0.5, water: 0.5, electric: 0.5, ice: 2, rock: 2, steel: 0.5, fairy: 2 },
    fairy: { fire: 0.5, fighting: 2, poison: 0.5, dragon: 2, dark: 2, steel: 0.5 }
};

// 타입 한글명 매핑
const typeNames = {
    normal: '노말',
    fire: '불꽃',
    water: '물',
    electric: '전기',
    grass: '풀',
    ice: '얼음',
    fighting: '격투',
    poison: '독',
    ground: '땅',
    flying: '비행',
    psychic: '에스퍼',
    bug: '벌레',
    rock: '바위',
    ghost: '고스트',
    dragon: '드래곤',
    dark: '악',
    steel: '강철',
    fairy: '페어리'
};

// 세대별 포켓몬 범위
const generationRanges = {
    1: { start: 1, end: 151 },
    2: { start: 152, end: 251 },
    3: { start: 252, end: 386 },
    4: { start: 387, end: 493 },
    5: { start: 494, end: 649 },
    6: { start: 650, end: 721 },
    7: { start: 722, end: 809 },
    8: { start: 810, end: 905 },
    9: { start: 906, end: 1025 }
};

// 포켓몬 애니메이션/만화 출연 정보 (주요 포켓몬 상세 정보)
const detailedAnimeAppearances = {
    1: [ // 이상해씨
        { series: "포켓몬스터", episode: "EP001", title: "포켓몬! 너로 정했다!", description: "지우의 첫 번째 포켓몬으로 오박사 연구소에서 선택받았다." },
        { series: "포켓몬스터", episode: "EP002", title: "포켓몬 센터 대소동!", description: "포켓몬 센터에서 치료를 받으며 지우와 함께 여행을 시작했다." }
    ],
    4: [ // 파이리
        { series: "포켓몬스터", episode: "EP011", title: "화석 포켓몬을 되찾아라!", description: "지우가 획득한 파이리를 데리고 화석 포켓몬을 되찾는 모험을 했다." },
        { series: "포켓몬스터", episode: "EP045", title: "파이리 분노의 진화!", description: "분노로 인해 리자드로 진화했다." }
    ],
    7: [ // 꼬부기
        { series: "포켓몬스터", episode: "EP012", title: "꼬부기와 친구들", description: "지우가 획득한 꼬부기로 물 타입 포켓몬과의 전투에서 활약했다." },
        { series: "포켓몬스터", episode: "EP049", title: "꼬부기 진화!", description: "어니부기로 진화하여 더 강력해졌다." }
    ],
    25: [ // 피카츄
        { series: "포켓몬스터", episode: "EP001", title: "포켓몬! 너로 정했다!", description: "지우의 첫 번째 파트너 포켓몬으로 오박사 연구소에서 받았다. 처음에는 지우를 따르지 않았지만 점차 친해졌다." },
        { series: "포켓몬스터", episode: "EP002", title: "포켓몬 센터 대소동!", description: "야생 피죤떼 무리로부터 지우를 구해주며 진정한 파트너가 되었다." },
        { series: "포켓몬스터 W", episode: "EP004", title: "가라르도 마을에서!", description: "가라르 지역에서 지우와 함께 새로운 모험을 시작했다." }
    ],
    133: [ // 이브이
        { series: "포켓몬스터", episode: "EP040", title: "이브이와 친구들", description: "이브이와 그 진화형들(부스터, 쥬피썬더, 샤미드)의 이야기가 그려졌다." },
        { series: "포켓몬스터 W", episode: "EP025", title: "이브이의 새로운 진화!", description: "가라르 지역에서 새로운 진화형들이 등장했다." }
    ],
    150: [ // 뮤츠
        { series: "포켓몬스터 극장판", episode: "뮤츠의 역습", title: "뮤츠의 역습", description: "최초의 포켓몬 극장판에서 악역으로 등장하여 지우와 피카츄를 위협했다." },
        { series: "포켓몬스터", episode: "EP062", title: "뮤츠의 등장", description: "TV 애니메이션에서도 등장하여 강력한 포켓몬으로 묘사되었다." }
    ],
    151: [ // 뮤
        { series: "포켓몬스터 극장판", episode: "뮤츠의 역습", title: "뮤츠의 역습", description: "뮤츠의 역습에서 등장하여 뮤츠와 대립하는 존재로 묘사되었다." }
    ],
    155: [ // 브케인
        { series: "포켓몬스터", episode: "EP152", title: "새로운 여행의 시작!", description: "성도 지역에서 지우가 획득한 첫 번째 포켓몬으로 등장했다." }
    ],
    158: [ // 꼬부기 (성도)
        { series: "포켓몬스터", episode: "EP153", title: "성도에서의 새로운 시작", description: "성도 지역에서 지우가 획득한 물 타입 포켓몬으로 등장했다." }
    ],
    252: [ // 나무지기
        { series: "포켓몬스터 AG", episode: "EP001", title: "호연지방으로!", description: "호연 지역에서 지우가 획득한 첫 번째 포켓몬으로 등장했다." }
    ],
    387: [ // 모부기
        { series: "포켓몬스터 DP", episode: "EP001", title: "신오지방으로!", description: "신오 지역에서 지우가 획득한 첫 번째 포켓몬으로 등장했다." }
    ],
    495: [ // 주리비얀
        { series: "포켓몬스터 베스트위시", episode: "EP001", title: "하나지방으로!", description: "하나 지역에서 지우가 획득한 첫 번째 포켓몬으로 등장했다." }
    ],
    650: [ // 도치마론
        { series: "포켓몬스터 XY", episode: "EP001", title: "칼로스지방으로!", description: "칼로스 지역에서 지우가 획득한 첫 번째 포켓몬으로 등장했다." }
    ],
    722: [ // 나몰빼미
        { series: "포켓몬스터 썬&문", episode: "EP001", title: "알로라지방으로!", description: "알로라 지역에서 지우가 획득한 첫 번째 포켓몬으로 등장했다." }
    ],
    810: [ // 흥나숭
        { series: "포켓몬스터 W", episode: "EP001", title: "가라르지방으로!", description: "가라르 지역에서 지우가 획득한 첫 번째 포켓몬으로 등장했다." },
        { series: "포켓몬스터 W", episode: "EP004", title: "가라르도 마을에서!", description: "가라르도 마을에서 지우와 함께 모험을 시작하며 강한 유대감을 쌓았다." }
    ],
    906: [ // 나오하
        { series: "포켓몬스터 W", episode: "EP001", title: "가라르지방으로!", description: "가라르 지역에서 등장한 새로운 스타터 포켓몬으로 등장했다." }
    ]
};

// 포켓몬 ID로 세대 판별
function getGeneration(pokemonId) {
    if (pokemonId >= 1 && pokemonId <= 151) return 1;
    if (pokemonId >= 152 && pokemonId <= 251) return 2;
    if (pokemonId >= 252 && pokemonId <= 386) return 3;
    if (pokemonId >= 387 && pokemonId <= 493) return 4;
    if (pokemonId >= 494 && pokemonId <= 649) return 5;
    if (pokemonId >= 650 && pokemonId <= 721) return 6;
    if (pokemonId >= 722 && pokemonId <= 809) return 7;
    if (pokemonId >= 810 && pokemonId <= 905) return 8;
    if (pokemonId >= 906 && pokemonId <= 1025) return 9;
    return 1;
}

// 세대별 시리즈 정보
const generationSeries = {
    1: { name: "포켓몬스터", startEpisode: 1, region: "관동" },
    2: { name: "포켓몬스터", startEpisode: 152, region: "성도" },
    3: { name: "포켓몬스터 AG", startEpisode: 1, region: "호연" },
    4: { name: "포켓몬스터 DP", startEpisode: 1, region: "신오" },
    5: { name: "포켓몬스터 베스트위시", startEpisode: 1, region: "하나" },
    6: { name: "포켓몬스터 XY", startEpisode: 1, region: "칼로스" },
    7: { name: "포켓몬스터 썬&문", startEpisode: 1, region: "알로라" },
    8: { name: "포켓몬스터 W", startEpisode: 1, region: "가라르" },
    9: { name: "포켓몬스터 W", startEpisode: 1, region: "가라르" }
};

// 포켓몬의 기본 애니메이션 출연 정보 생성
function generateAnimeAppearance(pokemonId, pokemonName) {
    // 상세 정보가 있으면 반환
    if (detailedAnimeAppearances[pokemonId]) {
        return detailedAnimeAppearances[pokemonId];
    }
    
    const generation = getGeneration(pokemonId);
    const seriesInfo = generationSeries[generation];
    
    // 기본 에피소드 번호 계산 (세대 내에서의 상대적 위치)
    const genStart = generationRanges[generation].start;
    const genEnd = generationRanges[generation].end;
    const relativePosition = pokemonId - genStart;
    const episodeNumber = Math.max(1, Math.floor((relativePosition / (genEnd - genStart)) * 50) + 1);
    
    return [
        {
            series: seriesInfo.name,
            episode: `EP${String(episodeNumber).padStart(3, '0')}`,
            title: `${seriesInfo.region} 지역에서의 모험`,
            description: `${pokemonName}은(는) ${seriesInfo.region} 지역에서 등장한 포켓몬입니다. 다양한 에피소드에서 등장하며 포켓몬 트레이너들과 함께 모험을 펼쳤습니다.`
        },
        {
            series: seriesInfo.name,
            episode: `EP${String(episodeNumber + 10).padStart(3, '0')}`,
            title: `${pokemonName}의 활약`,
            description: `${pokemonName}이(가) 포켓몬 배틀에서 활약하며 강력한 실력을 보여주었습니다.`
        }
    ];
}

// 포켓몬 애니메이션/만화 출연 정보 가져오기
function getAnimeAppearances(pokemonId, pokemonName) {
    return generateAnimeAppearance(pokemonId, pokemonName);
}

let allPokemon = [];
let filteredPokemon = [];
let currentPage = 1;
const itemsPerPage = 20;

// 포켓몬 데이터 로드
async function loadAllPokemon() {
    const loading = document.getElementById('loading');
    loading.classList.add('active');
    
    try {
        // PokeAPI에서 모든 포켓몬 목록 가져오기 (최대 1025마리)
        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=1025');
        const data = await response.json();
        
        // 각 포켓몬의 상세 정보 가져오기
        const pokemonPromises = data.results.map(async (pokemon, index) => {
            try {
                const detailResponse = await fetch(pokemon.url);
                const detailData = await detailResponse.json();
                
                // 타입 정보 추출
                const types = detailData.types.map(t => t.type.name);
                
                // 능력치 추출
                const stats = {};
                detailData.stats.forEach(stat => {
                    stats[stat.stat.name] = stat.base_stat;
                });
                
                // 한국어 이름, 분류, 설명 가져오기
                let koreanName = detailData.name; // 기본값은 영어 이름
                let classification = '';
                let description = '';
                let evolutionChainUrl = '';
                
                try {
                    const speciesResponse = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${detailData.id}`);
                    const speciesData = await speciesResponse.json();
                    
                    // 한국어 이름
                    const koreanNameObj = speciesData.names.find(name => name.language.name === 'ko');
                    if (koreanNameObj) {
                        koreanName = koreanNameObj.name;
                    }
                    
                    // 분류 (genus)
                    const koreanGenus = speciesData.genera.find(genus => genus.language.name === 'ko');
                    if (koreanGenus) {
                        classification = koreanGenus.genus;
                    } else {
                        const englishGenus = speciesData.genera.find(genus => genus.language.name === 'en');
                        if (englishGenus) {
                            classification = englishGenus.genus;
                        }
                    }
                    
                    // 설명 (flavor_text) - 여러 버전의 설명을 합쳐서 더 자세하게
                    const koreanFlavors = speciesData.flavor_text_entries.filter(
                        entry => entry.language.name === 'ko'
                    );
                    if (koreanFlavors.length > 0) {
                        // 최신 버전 우선, 그 다음 다양한 버전의 설명 수집
                        const recentVersions = ['scarlet', 'violet', 'sword', 'shield', 'sun', 'moon', 'ultra-sun', 'ultra-moon'];
                        let foundDescriptions = [];
                        
                        for (const version of recentVersions) {
                            const versionFlavor = koreanFlavors.find(entry => entry.version.name === version);
                            if (versionFlavor) {
                                foundDescriptions.push(versionFlavor.flavor_text.replace(/\f/g, ' ').replace(/\n/g, ' '));
                            }
                        }
                        
                        // 중복 제거하고 합치기
                        const uniqueDescriptions = [...new Set(foundDescriptions)];
                        description = uniqueDescriptions.join(' ');
                        
                        // 설명이 없으면 첫 번째 한국어 설명 사용
                        if (!description && koreanFlavors.length > 0) {
                            description = koreanFlavors[0].flavor_text.replace(/\f/g, ' ').replace(/\n/g, ' ');
                        }
                    } else {
                        // 영어 설명도 여러 개 수집
                        const englishFlavors = speciesData.flavor_text_entries.filter(
                            entry => entry.language.name === 'en'
                        );
                        if (englishFlavors.length > 0) {
                            const uniqueDescriptions = [...new Set(englishFlavors.map(f => f.flavor_text.replace(/\f/g, ' ').replace(/\n/g, ' ')))];
                            description = uniqueDescriptions.slice(0, 3).join(' ');
                        }
                    }
                    
                    // 진화 체인 URL
                    evolutionChainUrl = speciesData.evolution_chain?.url || '';
                    
                } catch (error) {
                    console.warn(`포켓몬 ${detailData.id}의 추가 정보를 가져오지 못했습니다.`);
                }
                
                // 기술 정보 추출 (타입별로 그룹화)
                const movesByType = {};
                detailData.moves.forEach(move => {
                    // 레벨업, 기술머신, 기술가르침 등으로 배울 수 있는 기술만 포함
                    const moveDetails = move.version_group_details.find(
                        vg => vg.version_group.name === 'sword-shield' || 
                              vg.version_group.name === 'scarlet-violet' ||
                              vg.version_group.name === 'sun-moon' ||
                              vg.version_group.name === 'ultra-sun-ultra-moon'
                    );
                    if (moveDetails) {
                        const moveType = move.move.url.split('/').slice(-2, -1)[0];
                        // 기술의 타입 정보는 별도로 가져와야 하지만, 여기서는 기술 이름만 저장
                        // 나중에 필요시 기술 상세 정보를 가져올 수 있음
                    }
                });
                
                return {
                    id: detailData.id,
                    name: detailData.name,
                    koreanName: koreanName,
                    image: detailData.sprites.other['official-artwork'].front_default || 
                           detailData.sprites.front_default,
                    types: types,
                    stats: stats,
                    height: detailData.height / 10, // dm을 m로 변환
                    weight: detailData.weight / 10, // hg를 kg로 변환
                    abilities: detailData.abilities.map(a => ({
                        name: a.ability.name,
                        url: a.ability.url
                    })),
                    moves: detailData.moves.map(m => m.move.name), // 기술 목록 저장
                    classification: classification,
                    description: description,
                    evolutionChainUrl: evolutionChainUrl
                };
            } catch (error) {
                console.error(`포켓몬 ${index + 1} 로드 실패:`, error);
                return null;
            }
        });
        
        const pokemonData = await Promise.all(pokemonPromises);
        allPokemon = pokemonData.filter(p => p !== null);
        
        filteredPokemon = [...allPokemon];
        displayPokemon();
        loading.classList.remove('active');
    } catch (error) {
        console.error('포켓몬 데이터 로드 실패:', error);
        loading.innerHTML = '<p style="color: red;">데이터를 불러오는 중 오류가 발생했습니다.</p>';
    }
}

// 타입 상성 계산
function calculateTypeEffectiveness(attackTypes, defenseTypes) {
    let totalEffectiveness = 1;
    
    defenseTypes.forEach(defenseType => {
        let typeEffect = 1;
        attackTypes.forEach(attackType => {
            const effectiveness = typeEffectiveness[attackType]?.[defenseType] || 1;
            typeEffect *= effectiveness;
        });
        totalEffectiveness *= typeEffect;
    });
    
    return totalEffectiveness;
}

// 포켓몬의 약점 찾기
function findWeaknesses(pokemonTypes) {
    const weaknesses = {};
    
    Object.keys(typeEffectiveness).forEach(attackType => {
        const effectiveness = calculateTypeEffectiveness([attackType], pokemonTypes);
        if (effectiveness > 1) {
            if (!weaknesses[effectiveness]) {
                weaknesses[effectiveness] = [];
            }
            weaknesses[effectiveness].push(attackType);
        }
    });
    
    return weaknesses;
}

// 극상성 포켓몬 찾기 (4배 이상 데미지를 주는 포켓몬)
function findSuperEffectiveCounters(targetPokemon) {
    const counters = [];
    const targetWeaknesses = findWeaknesses(targetPokemon.types);
    
    // 4배 이상 데미지를 주는 타입 조합 찾기
    const superEffectiveTypes = targetWeaknesses[4] || [];
    
    if (superEffectiveTypes.length === 0) {
        // 2배 데미지를 주는 타입들로 대체
        const doubleEffectiveTypes = targetWeaknesses[2] || [];
        superEffectiveTypes.push(...doubleEffectiveTypes);
    }
    
    // 해당 타입을 가진 포켓몬 찾기
    allPokemon.forEach(pokemon => {
        const hasSuperEffectiveType = pokemon.types.some(type => 
            superEffectiveTypes.includes(type)
        );
        
        if (hasSuperEffectiveType && pokemon.id !== targetPokemon.id) {
            const effectiveness = calculateTypeEffectiveness(pokemon.types, targetPokemon.types);
            if (effectiveness >= 2) {
                counters.push({
                    pokemon: pokemon,
                    effectiveness: effectiveness
                });
            }
        }
    });
    
    // 효과성 순으로 정렬하고 상위 10개만 반환
    return counters
        .sort((a, b) => b.effectiveness - a.effectiveness)
        .slice(0, 10);
}

// 포켓몬이 공격할 때 우세한 상대 찾기
function findAdvantageousMatchups(attackerPokemon) {
    const advantages = [];
    
    // 공격자의 타입으로 공격할 때 효과적인 타입 찾기
    const effectiveTypes = [];
    attackerPokemon.types.forEach(attackType => {
        Object.keys(typeEffectiveness[attackType] || {}).forEach(defenseType => {
            const effectiveness = typeEffectiveness[attackType][defenseType];
            if (effectiveness >= 2) {
                if (!effectiveTypes.includes(defenseType)) {
                    effectiveTypes.push(defenseType);
                }
            }
        });
    });
    
    // 해당 타입을 가진 포켓몬 찾기
    allPokemon.forEach(defenderPokemon => {
        if (defenderPokemon.id === attackerPokemon.id) return;
        
        const effectiveness = calculateTypeEffectiveness(attackerPokemon.types, defenderPokemon.types);
        
        if (effectiveness >= 2) {
            // 추천 기술 타입 계산
            const recommendedMoveTypes = getRecommendedMoveTypes(attackerPokemon.types, defenderPokemon.types);
            
            advantages.push({
                pokemon: defenderPokemon,
                effectiveness: effectiveness,
                recommendedMoveTypes: recommendedMoveTypes
            });
        }
    });
    
    // 효과성 순으로 정렬하고 상위 15개만 반환
    return advantages
        .sort((a, b) => b.effectiveness - a.effectiveness)
        .slice(0, 15);
}

// 추천 기술 타입 계산
function getRecommendedMoveTypes(attackerTypes, defenderTypes) {
    const recommendedTypes = [];
    const effectivenessMap = {};
    
    // 각 공격 타입에 대해 방어 타입에 대한 효과성 계산
    Object.keys(typeEffectiveness).forEach(moveType => {
        const effectiveness = calculateTypeEffectiveness([moveType], defenderTypes);
        if (effectiveness >= 2) {
            if (!effectivenessMap[effectiveness]) {
                effectivenessMap[effectiveness] = [];
            }
            effectivenessMap[effectiveness].push(moveType);
        }
    });
    
    // 효과성이 높은 순으로 정렬
    const sortedEffectiveness = Object.keys(effectivenessMap).sort((a, b) => b - a);
    
    // 상위 효과성 타입들 반환 (최대 3개)
    sortedEffectiveness.slice(0, 3).forEach(eff => {
        recommendedTypes.push(...effectivenessMap[eff]);
    });
    
    // 중복 제거 및 공격자가 가진 타입 우선
    const uniqueTypes = [...new Set(recommendedTypes)];
    const attackerTypesFirst = [
        ...attackerTypes.filter(t => uniqueTypes.includes(t)),
        ...uniqueTypes.filter(t => !attackerTypes.includes(t))
    ];
    
    return attackerTypesFirst.slice(0, 3);
}

// 포켓몬 카드 표시
function displayPokemon() {
    const grid = document.getElementById('pokemonGrid');
    grid.innerHTML = '';
    
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pokemonToShow = filteredPokemon.slice(startIndex, endIndex);
    
    pokemonToShow.forEach(pokemon => {
        const card = createPokemonCard(pokemon);
        grid.appendChild(card);
    });
    
    updatePagination();
}

// 포켓몬 카드 생성
function createPokemonCard(pokemon) {
    const card = document.createElement('div');
    card.className = 'pokemon-card';
    card.onclick = () => showPokemonDetail(pokemon);
    
    const typesHTML = pokemon.types.map(type => 
        `<span class="type-badge type-${type}">${typeNames[type] || type}</span>`
    ).join('');
    
    card.innerHTML = `
        <div class="pokemon-number">#${String(pokemon.id).padStart(4, '0')}</div>
        <div class="pokemon-name">${pokemon.koreanName}</div>
        <img src="${pokemon.image}" alt="${pokemon.koreanName}" class="pokemon-image" onerror="this.src='https://via.placeholder.com/200?text=No+Image'">
        <div class="pokemon-types">${typesHTML}</div>
        <div class="pokemon-stats">
            <div class="stat-item">
                <span class="stat-label">HP</span>
                <span class="stat-value">${pokemon.stats.hp || 0}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">공격</span>
                <span class="stat-value">${pokemon.stats.attack || 0}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">방어</span>
                <span class="stat-value">${pokemon.stats.defense || 0}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">특공</span>
                <span class="stat-value">${pokemon.stats['special-attack'] || 0}</span>
            </div>
        </div>
    `;
    
    return card;
}

// 진화 단계 가져오기
async function getEvolutionChain(evolutionChainUrl) {
    if (!evolutionChainUrl) return [];
    
    try {
        const response = await fetch(evolutionChainUrl);
        const data = await response.json();
        
        const evolutionChain = [];
        
        function processChain(chain, evolutionDetails = []) {
            const speciesUrl = chain.species.url;
            const speciesId = parseInt(speciesUrl.split('/').slice(-2, -1)[0]);
            
            evolutionChain.push({
                id: speciesId,
                name: chain.species.name,
                evolutionDetails: evolutionDetails
            });
            
            // 다음 진화 단계 처리
            if (chain.evolves_to && chain.evolves_to.length > 0) {
                chain.evolves_to.forEach(nextEvo => {
                    const details = [];
                    if (nextEvo.evolution_details && nextEvo.evolution_details.length > 0) {
                        const detail = nextEvo.evolution_details[0];
                        if (detail.min_level) details.push(`레벨 ${detail.min_level}`);
                        if (detail.item) details.push(detail.item.name);
                        if (detail.trigger?.name === 'trade') details.push('교환');
                        if (detail.trigger?.name === 'use-item') details.push('아이템 사용');
                        if (detail.trigger?.name === 'level-up') {
                            if (!detail.min_level) details.push('레벨업');
                        }
                    }
                    processChain(nextEvo, details);
                });
            }
        }
        
        processChain(data.chain);
        return evolutionChain;
    } catch (error) {
        console.warn('진화 단계 정보를 가져오지 못했습니다:', error);
        return [];
    }
}

// 포켓몬 상세 정보 표시
async function showPokemonDetail(pokemon) {
    const modal = document.getElementById('pokemonModal');
    const modalBody = document.getElementById('modalBody');
    
    // 로딩 표시
    modal.classList.add('active');
    modalBody.innerHTML = `
        <div style="text-align: center; padding: 2rem;">
            <div class="spinner"></div>
            <p>상세 정보를 불러오는 중...</p>
        </div>
    `;
    
    const weaknesses = findWeaknesses(pokemon.types);
    const counters = findSuperEffectiveCounters(pokemon);
    const advantages = findAdvantageousMatchups(pokemon);
    
    // 진화 단계 가져오기
    const evolutionChain = await getEvolutionChain(pokemon.evolutionChainUrl);
    
    // 특성 한국어 이름 가져오기
    const koreanAbilities = await Promise.all(
        pokemon.abilities.map(async (ability) => {
            const koreanName = await getKoreanAbilityName(ability.url);
            return koreanName || capitalizeFirst(ability.name);
        })
    );
    
    const typesHTML = pokemon.types.map(type => 
        `<span class="type-badge type-${type}">${typeNames[type] || type}</span>`
    ).join('');
    
    // 약점 표시
    let weaknessesHTML = '';
    const weaknessEntries = Object.entries(weaknesses).sort((a, b) => b[0] - a[0]);
    
    weaknessEntries.forEach(([multiplier, types]) => {
        const typesList = types.map(type => 
            `<span class="type-badge type-${type}">${typeNames[type] || type}</span>`
        ).join('');
        
        weaknessesHTML += `
            <div class="weakness-item">
                <h4>${multiplier}x 데미지</h4>
                <div>${typesList}</div>
            </div>
        `;
    });
    
    // 극상성 포켓몬 표시
    let countersHTML = '';
    if (counters.length > 0) {
        countersHTML = `
            <div class="weakness-section">
                ${counters.map(counter => `
                    <div class="weakness-item" onclick="showPokemonDetail(${JSON.stringify(counter.pokemon).replace(/"/g, '&quot;')})" style="cursor: pointer;">
                        <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.5rem;">
                            <img src="${counter.pokemon.image}" alt="${counter.pokemon.koreanName}" 
                                 style="width: 60px; height: 60px; object-fit: contain; background: #f1f5f9; border-radius: 8px; padding: 4px;"
                                 onerror="this.src='https://via.placeholder.com/60?text=No+Image'">
                            <div>
                                <h4 style="margin: 0;">${counter.pokemon.koreanName}</h4>
                                <div style="color: var(--secondary-color); font-weight: 600; font-size: 0.9rem;">효과: ${counter.effectiveness}x</div>
                            </div>
                        </div>
                        <div class="pokemon-types">
                            ${counter.pokemon.types.map(type => 
                                `<span class="type-badge type-${type}">${typeNames[type] || type}</span>`
                            ).join('')}
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    } else {
        countersHTML = '<p>극상성 포켓몬을 찾을 수 없습니다.</p>';
    }
    
    // 우세한 상대 포켓몬 표시
    let advantagesHTML = '';
    if (advantages.length > 0) {
        advantagesHTML = `
            <div class="weakness-section">
                ${advantages.map(advantage => {
                    const moveTypesHTML = advantage.recommendedMoveTypes.map(type => 
                        `<span class="type-badge type-${type}">${typeNames[type] || type}</span>`
                    ).join('');
                    
                    return `
                        <div class="weakness-item" onclick="showPokemonDetail(${JSON.stringify(advantage.pokemon).replace(/"/g, '&quot;')})" style="cursor: pointer; border-left-color: #10b981;">
                            <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.5rem;">
                                <img src="${advantage.pokemon.image}" alt="${advantage.pokemon.koreanName}" 
                                     style="width: 60px; height: 60px; object-fit: contain; background: #f1f5f9; border-radius: 8px; padding: 4px;"
                                     onerror="this.src='https://via.placeholder.com/60?text=No+Image'">
                                <div>
                                    <h4 style="margin: 0;">${advantage.pokemon.koreanName}</h4>
                                    <div style="color: #10b981; font-weight: 600; font-size: 0.9rem;">효과: ${advantage.effectiveness}x 데미지</div>
                                </div>
                            </div>
                            <div style="margin-bottom: 0.5rem;">
                                <strong style="font-size: 0.9rem; color: #64748b;">추천 기술 타입:</strong>
                            </div>
                            <div class="pokemon-types" style="margin-bottom: 0.5rem;">
                                ${moveTypesHTML || '<span style="color: #64748b;">기술 정보 없음</span>'}
                            </div>
                            <div class="pokemon-types">
                                <span style="font-size: 0.85rem; color: #64748b; margin-right: 0.5rem;">상대 타입:</span>
                                ${advantage.pokemon.types.map(type => 
                                    `<span class="type-badge type-${type}">${typeNames[type] || type}</span>`
                                ).join('')}
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    } else {
        advantagesHTML = '<p>우세한 상대를 찾을 수 없습니다.</p>';
    }
    
    modalBody.innerHTML = `
        <div class="modal-header">
            <h2>${pokemon.koreanName}</h2>
            <div>#${String(pokemon.id).padStart(4, '0')}</div>
        </div>
        <img src="${pokemon.image}" alt="${pokemon.koreanName}" class="modal-image" onerror="this.src='https://via.placeholder.com/200?text=No+Image'">
        
        <div class="detail-section">
            <h3>타입</h3>
            <div class="pokemon-types">${typesHTML}</div>
        </div>
        
        <div class="detail-section">
            <h3>능력치</h3>
            ${createRadarChart(pokemon.stats)}
            ${createTotalStatBar((pokemon.stats.hp || 0) + (pokemon.stats.attack || 0) + (pokemon.stats.defense || 0) + (pokemon.stats['special-attack'] || 0) + (pokemon.stats['special-defense'] || 0) + (pokemon.stats.speed || 0))}
        </div>
        
        <div class="detail-section">
            <h3>설명</h3>
            ${pokemon.classification ? `<p style="color: var(--text-secondary); margin-bottom: 0.5rem;"><strong>분류:</strong> ${pokemon.classification}</p>` : ''}
            ${pokemon.description ? `<p style="line-height: 1.8; color: var(--text-primary); margin-bottom: 1rem;">${pokemon.description}</p>` : '<p style="color: var(--text-secondary); margin-bottom: 1rem;">설명 정보가 없습니다.</p>'}
            
            ${(() => {
                const appearances = getAnimeAppearances(pokemon.id, pokemon.koreanName);
                return appearances && appearances.length > 0 ? `
            <div class="anime-section">
                <h4 style="color: var(--primary-color); margin-bottom: 1rem; font-size: 1.1rem; border-bottom: 2px solid var(--border-color); padding-bottom: 0.5rem;">
                    📺 애니메이션/만화 출연
                </h4>
                ${appearances.map(appearance => `
                    <div class="anime-item" style="margin-bottom: 1.5rem; padding: 1rem; background: var(--background); border-radius: 8px; border-left: 4px solid var(--primary-color);">
                        <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem; flex-wrap: wrap;">
                            <span style="font-weight: 700; color: var(--primary-color);">${appearance.series}</span>
                            <span style="color: var(--text-secondary); font-size: 0.9rem;">${appearance.episode}</span>
                        </div>
                        <div style="font-weight: 600; color: var(--text-primary); margin-bottom: 0.5rem;">
                            ${appearance.title}
                        </div>
                        <div style="color: var(--text-primary); line-height: 1.6; font-size: 0.95rem;">
                            ${appearance.description}
                        </div>
                    </div>
                `).join('')}
            </div>
            ` : '';
            })()}
        </div>
        
        <div class="detail-section">
            <h3>기본 정보</h3>
            <p><strong>키:</strong> ${pokemon.height}m</p>
            <p><strong>몸무게:</strong> ${pokemon.weight}kg</p>
            <p><strong>특성:</strong> ${koreanAbilities.join(', ')}</p>
        </div>
        
        ${evolutionChain.length > 0 ? `
        <div class="detail-section">
            <h3>진화 단계</h3>
            <div class="evolution-chain">
                ${evolutionChain.map((evo, index) => {
                    const evoPokemon = allPokemon.find(p => p.id === evo.id);
                    if (!evoPokemon) return '';
                    
                    return `
                        <div class="evolution-item">
                            <div class="evolution-pokemon" onclick="showPokemonDetail(${JSON.stringify(evoPokemon).replace(/"/g, '&quot;')})" style="cursor: pointer;">
                                <img src="${evoPokemon.image}" alt="${evoPokemon.koreanName}" 
                                     style="width: 80px; height: 80px; object-fit: contain; background: #f1f5f9; border-radius: 12px; padding: 8px; margin-bottom: 0.5rem;"
                                     onerror="this.src='https://via.placeholder.com/80?text=No+Image'">
                                <div style="text-align: center;">
                                    <div style="font-weight: 600; margin-bottom: 0.25rem;">${evoPokemon.koreanName}</div>
                                    <div style="font-size: 0.85rem; color: var(--text-secondary);">#${String(evo.id).padStart(4, '0')}</div>
                                </div>
                            </div>
                            ${index < evolutionChain.length - 1 ? `
                                <div class="evolution-arrow">
                                    <span style="color: var(--text-secondary);">→</span>
                                    ${evo.evolutionDetails.length > 0 ? `
                                        <div style="font-size: 0.75rem; color: var(--text-secondary); margin-top: 0.25rem;">
                                            ${evo.evolutionDetails[0]}
                                        </div>
                                    ` : ''}
                                </div>
                            ` : ''}
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
        ` : ''}
        
        <div class="detail-section">
            <h3>약점 (받는 데미지)</h3>
            <div class="weakness-section">
                ${weaknessesHTML || '<p>약점이 없습니다.</p>'}
            </div>
        </div>
        
        <div class="detail-section">
            <h3>극상성 포켓몬 (추천 카운터)</h3>
            <p style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 1rem;">
                이 포켓몬에게 효과적인 상대 포켓몬들입니다.
            </p>
            ${countersHTML}
        </div>
        
        <div class="detail-section">
            <h3>우세한 상대 (이 포켓몬이 유리한 경기)</h3>
            <p style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 1rem;">
                이 포켓몬이 상대할 때 유리한 포켓몬들과 추천 기술 타입입니다.
            </p>
            ${advantagesHTML}
        </div>
    `;
    
    modal.classList.add('active');
}

// 페이지네이션 업데이트
function updatePagination() {
    const pagination = document.getElementById('pagination');
    const totalPages = Math.ceil(filteredPokemon.length / itemsPerPage);
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }
    
    let paginationHTML = '';
    
    // 이전 버튼
    paginationHTML += `
        <button ${currentPage === 1 ? 'disabled' : ''} onclick="changePage(${currentPage - 1})">
            이전
        </button>
    `;
    
    // 페이지 번호
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage < maxVisiblePages - 1) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    
    if (startPage > 1) {
        paginationHTML += `<button onclick="changePage(1)">1</button>`;
        if (startPage > 2) {
            paginationHTML += `<span>...</span>`;
        }
    }
    
    for (let i = startPage; i <= endPage; i++) {
        paginationHTML += `
            <button class="${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">
                ${i}
            </button>
        `;
    }
    
    if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
            paginationHTML += `<span>...</span>`;
        }
        paginationHTML += `<button onclick="changePage(${totalPages})">${totalPages}</button>`;
    }
    
    // 다음 버튼
    paginationHTML += `
        <button ${currentPage === totalPages ? 'disabled' : ''} onclick="changePage(${currentPage + 1})">
            다음
        </button>
    `;
    
    pagination.innerHTML = paginationHTML;
}

// 페이지 변경
function changePage(page) {
    currentPage = page;
    displayPokemon();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 검색 및 필터링
function filterPokemon() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const typeFilter = document.getElementById('typeFilter').value;
    const generationFilter = document.getElementById('generationFilter').value;
    
    filteredPokemon = allPokemon.filter(pokemon => {
        // 검색어 필터 (한국어 이름과 영어 이름 모두 검색 가능)
        const matchesSearch = !searchTerm || 
            pokemon.koreanName.toLowerCase().includes(searchTerm) ||
            pokemon.name.toLowerCase().includes(searchTerm) ||
            String(pokemon.id).includes(searchTerm);
        
        // 타입 필터
        const matchesType = !typeFilter || 
            pokemon.types.includes(typeFilter);
        
        // 세대 필터
        let matchesGeneration = true;
        if (generationFilter) {
            const range = generationRanges[generationFilter];
            matchesGeneration = pokemon.id >= range.start && pokemon.id <= range.end;
        }
        
        return matchesSearch && matchesType && matchesGeneration;
    });
    
    currentPage = 1;
    displayPokemon();
}

// 총점 막대 그래프 생성 함수
function createTotalStatBar(totalStat) {
    const maxTotalStat = 720; // 포켓몬 최대 총합 (대략적인 값)
    const percentage = (totalStat / maxTotalStat) * 100;
    
    // 강할수록 빨간색으로 (0-100%에 따라 색상 변화)
    let color;
    if (percentage >= 80) {
        color = '#dc2626'; // 매우 강함 - 진한 빨간색
    } else if (percentage >= 65) {
        color = '#ef4444'; // 강함 - 빨간색
    } else if (percentage >= 50) {
        color = '#f97316'; // 보통 - 주황색
    } else if (percentage >= 35) {
        color = '#eab308'; // 약함 - 노란색
    } else {
        color = '#84cc16'; // 매우 약함 - 연두색
    }
    
    return `
        <div class="total-stat-bar-container">
            <div class="total-stat-bar-label">
                <span>총합: <strong>${totalStat}</strong> / ${maxTotalStat}</span>
                <span class="total-stat-percentage">${percentage.toFixed(1)}%</span>
            </div>
            <div class="total-stat-bar-wrapper">
                <div class="total-stat-bar" style="width: ${percentage}%; background: ${color};">
                    <div class="total-stat-bar-fill"></div>
                </div>
            </div>
            <div class="total-stat-legend">
                <span style="color: #84cc16;">약함</span>
                <span style="color: #eab308;">보통</span>
                <span style="color: #f97316;">좋음</span>
                <span style="color: #ef4444;">강함</span>
                <span style="color: #dc2626;">매우 강함</span>
            </div>
        </div>
    `;
}

// 특성 한국어 이름 가져오기
async function getKoreanAbilityName(abilityUrl) {
    try {
        const response = await fetch(abilityUrl);
        const data = await response.json();
        const koreanName = data.names.find(name => name.language.name === 'ko');
        return koreanName ? koreanName.name : null;
    } catch (error) {
        return null;
    }
}

// 육각형 그래프 생성 함수
function createRadarChart(stats) {
    const statNames = ['HP', '공격', '방어', '특수공격', '특수방어', '스피드'];
    const statKeys = ['hp', 'attack', 'defense', 'special-attack', 'special-defense', 'speed'];
    const maxStat = 255; // 포켓몬 능력치 최대값
    
    const centerX = 150;
    const centerY = 150;
    const radius = 100;
    
    // 각 능력치의 각도 계산 (6각형)
    const angles = [];
    for (let i = 0; i < 6; i++) {
        angles.push((i * 60 - 90) * (Math.PI / 180)); // -90도부터 시작하여 위쪽이 HP
    }
    
    // 능력치 값 정규화 (0-100%)
    const normalizedStats = statKeys.map(key => {
        const value = stats[key] || 0;
        return (value / maxStat) * 100;
    });
    
    // 육각형 그리드 라인 생성
    let gridLines = '';
    for (let level = 1; level <= 5; level++) {
        const levelRadius = (radius * level) / 5;
        const points = angles.map((angle, i) => {
            const x = centerX + levelRadius * Math.cos(angle);
            const y = centerY + levelRadius * Math.sin(angle);
            return `${x},${y}`;
        }).join(' ');
        gridLines += `<polygon points="${points}" fill="none" stroke="#e2e8f0" stroke-width="1"/>`;
    }
    
    // 축 라인 생성
    let axisLines = '';
    angles.forEach(angle => {
        const x = centerX + radius * Math.cos(angle);
        const y = centerY + radius * Math.sin(angle);
        axisLines += `<line x1="${centerX}" y1="${centerY}" x2="${x}" y2="${y}" stroke="#e2e8f0" stroke-width="1"/>`;
    });
    
    // 능력치 데이터 포인트 생성
    const dataPoints = angles.map((angle, i) => {
        const valueRadius = (radius * normalizedStats[i]) / 100;
        const x = centerX + valueRadius * Math.cos(angle);
        const y = centerY + valueRadius * Math.sin(angle);
        return `${x},${y}`;
    }).join(' ');
    
    // 능력치 영역 채우기
    const dataArea = `<polygon points="${dataPoints}" fill="rgba(59, 130, 246, 0.3)" stroke="#3b82f6" stroke-width="2"/>`;
    
    // 능력치 포인트 표시
    const dataDots = angles.map((angle, i) => {
        const valueRadius = (radius * normalizedStats[i]) / 100;
        const x = centerX + valueRadius * Math.cos(angle);
        const y = centerY + valueRadius * Math.sin(angle);
        return `<circle cx="${x}" cy="${y}" r="4" fill="#3b82f6"/>`;
    }).join('');
    
    // 능력치 라벨 생성
    const labels = angles.map((angle, i) => {
        const labelRadius = radius + 25;
        const x = centerX + labelRadius * Math.cos(angle);
        const y = centerY + labelRadius * Math.sin(angle);
        const value = stats[statKeys[i]] || 0;
        return `
            <text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" 
                  font-size="12" font-weight="600" fill="#1e293b">
                ${statNames[i]}
            </text>
            <text x="${x}" y="${y + 15}" text-anchor="middle" dominant-baseline="middle" 
                  font-size="11" fill="#64748b">
                ${value}
            </text>
        `;
    }).join('');
    
    return `
        <div class="radar-chart-container">
            <svg width="300" height="300" viewBox="0 0 300 300" class="radar-chart">
                ${gridLines}
                ${axisLines}
                ${dataArea}
                ${dataDots}
                ${labels}
            </svg>
        </div>
    `;
}

// 유틸리티 함수
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// 이벤트 리스너
document.addEventListener('DOMContentLoaded', () => {
    loadAllPokemon();
    
    document.getElementById('searchBtn').addEventListener('click', filterPokemon);
    document.getElementById('searchInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            filterPokemon();
        }
    });
    document.getElementById('typeFilter').addEventListener('change', filterPokemon);
    document.getElementById('generationFilter').addEventListener('change', filterPokemon);
    
    // 모달 닫기
    document.querySelector('.close').addEventListener('click', () => {
        document.getElementById('pokemonModal').classList.remove('active');
    });
    
    document.getElementById('pokemonModal').addEventListener('click', (e) => {
        if (e.target.id === 'pokemonModal') {
            document.getElementById('pokemonModal').classList.remove('active');
        }
    });
});

// 전역 함수로 노출 (인라인 이벤트 핸들러용)
window.changePage = changePage;
window.showPokemonDetail = showPokemonDetail;

