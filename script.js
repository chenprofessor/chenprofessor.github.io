// 三国人物查询应用的主要脚本

// 等待DOM加载完成
 document.addEventListener('DOMContentLoaded', function() {
    const inputElement = document.getElementById('characterInput');
    const searchButton = document.getElementById('searchButton');
    const resultContainer = document.getElementById('result');
    const suggestionsContainer = document.getElementById('suggestions');
    
    // 搜索功能
    function searchCharacter() {
        const inputValue = inputElement.value.trim();
        
        if (!inputValue) {
            showPlaceholder();
            return;
        }
        
        // 从本地数据中查找人物
        const character = sanguo_characters[inputValue];
        if (character) {
            displayCharacterInfo(character);
        } else {
            showNotFound(inputValue);
        }
        
        // 隐藏建议列表
        suggestionsContainer.style.display = 'none';
    }
    
    // 显示人物信息
    function displayCharacterInfo(character) {
        resultContainer.innerHTML = `
            <div class="character-info">
                <h2 class="character-name">${character.name}（${character.alsoKnownAs}）</h2>
                
                <div class="section">
                    <h3 class="section-title">基本介绍</h3>
                    <div class="section-content">
                        <p>${character.description}</p>
                        <p><strong>所属时期：</strong>${character.period}</p>
                        <p><strong>所属势力：</strong>${character.affiliation}</p>
                    </div>
                </div>
                
                <div class="section">
                    <h3 class="section-title">人物关系</h3>
                    <ul class="relationships">
                        ${character.relationships.map(rel => `
                            <li class="relationship-item">
                                <span class="relationship-type">${rel.type}：</span>
                                <strong>${rel.related_character_name}</strong> - ${rel.description}
                            </li>
                        `).join('')}
                    </ul>
                </div>
                
                <div class="section">
                    <h3 class="section-title">主要事迹与贡献</h3>
                    <ul class="section-content">
                        ${character.achievements.map(achievement => `
                            <li> ${achievement.content}</li>
                        `).join('')}
                    </ul>
                </div>
            </div>
        `;
        
        // 显示人物信息
        const infoElement = resultContainer.querySelector('.character-info');
        infoElement.style.display = 'block';
    }
    
    // 显示未找到的信息
    function showNotFound(name) {
        resultContainer.innerHTML = `
            <div class="character-info">
                <h2 class="character-name">未找到相关信息</h2>
                <div class="section">
                    <p>抱歉，我们的数据库中没有关于"${name}"的信息。</p>
                    <p>请尝试其他三国人物，如：诸葛亮、曹操、关羽、刘备、孙权等。</p>
                </div>
            </div>
        `;
        
        const infoElement = resultContainer.querySelector('.character-info');
        infoElement.style.display = 'block';
    }
    
    // 显示占位符
    function showPlaceholder() {
        resultContainer.innerHTML = `
            <div class="placeholder">
                <p>请输入三国人物姓名，点击查询按钮或按回车键获取相关信息</p>
            </div>
        `;
    }
    
    // 提供搜索建议
    function showSuggestions(query) {
        if (!query) {
            suggestionsContainer.style.display = 'none';
            return;
        }
        
        // 从本地数据中查找匹配的人物
        const matchedCharacters = [];
        for (const name in sanguo_characters) {
            const character = sanguo_characters[name];
            if (name.includes(query) || character.alsoKnownAs.includes(query)) {
                matchedCharacters.push(character);
            }
        }
        
        if (matchedCharacters.length > 0) {
            suggestionsContainer.innerHTML = matchedCharacters.map(char => 
                `<div class="suggestion-item">${char.name}</div>`
            ).join('');
            suggestionsContainer.style.display = 'block';
            
            // 为建议项添加点击事件
            document.querySelectorAll('.suggestion-item').forEach(item => {
                item.addEventListener('click', function() {
                    inputElement.value = this.textContent;
                    suggestionsContainer.style.display = 'none';
                    searchCharacter();
                });
            });
        } else {
            suggestionsContainer.style.display = 'none';
        }
    }
    
    // 事件监听器
    searchButton.addEventListener('click', searchCharacter);
    
    // 回车键搜索
    inputElement.addEventListener('keyup', function(event) {
        if (event.key === 'Enter') {
            searchCharacter();
        } else {
            // 实时显示搜索建议
            showSuggestions(this.value.trim());
        }
    });
    
    // 点击页面其他地方关闭建议列表
    document.addEventListener('click', function(event) {
        if (!inputElement.contains(event.target) && !suggestionsContainer.contains(event.target)) {
            suggestionsContainer.style.display = 'none';
        }
    });
    
    // 初始化显示占位符
    showPlaceholder();
});


