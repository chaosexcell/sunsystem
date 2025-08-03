class SolarSystem {
    constructor() {
        this.canvas = document.getElementById('solarSystem');
        this.ctx = this.canvas.getContext('2d');
        this.centerX = this.canvas.width / 2;
        this.centerY = this.canvas.height / 2;
        
        this.isPaused = false;
        this.speed = 1;
        this.time = 0;
        
        this.planets = this.initializePlanets();
        this.selectedPlanet = null;
        
        this.setupEventListeners();
        this.animate();
    }
    
    initializePlanets() {
        return [
            {
                name: '태양',
                color: '#FFD700',
                radius: 30,
                distance: 0,
                angle: 0,
                speed: 0,
                info: {
                    type: '항성',
                    diameter: '1,392,700 km',
                    mass: '1.989 × 10^30 kg',
                    temperature: '5,778 K',
                    description: '태양계의 중심에 있는 항성으로, 모든 행성들이 태양을 중심으로 공전합니다.'
                }
            },
            {
                name: '수성',
                color: '#8C7853',
                radius: 8,
                distance: 80,
                angle: 0,
                speed: 0.02,
                info: {
                    type: '암석 행성',
                    diameter: '4,879 km',
                    mass: '3.285 × 10^23 kg',
                    distance: '57.9 × 10^6 km',
                    description: '태양에서 가장 가까운 행성으로, 표면 온도 변화가 매우 큽니다.'
                }
            },
            {
                name: '금성',
                color: '#E6BE8A',
                radius: 12,
                distance: 120,
                angle: 45,
                speed: 0.015,
                info: {
                    type: '암석 행성',
                    diameter: '12,104 km',
                    mass: '4.867 × 10^24 kg',
                    distance: '108.2 × 10^6 km',
                    description: '지구와 크기가 비슷한 행성으로, 두꺼운 이산화탄소 대기로 인해 온실효과가 극심합니다.'
                }
            },
            {
                name: '지구',
                color: '#4B6CB7',
                radius: 13,
                distance: 170,
                angle: 90,
                speed: 0.012,
                info: {
                    type: '암석 행성',
                    diameter: '12,742 km',
                    mass: '5.972 × 10^24 kg',
                    distance: '149.6 × 10^6 km',
                    description: '우리가 살고 있는 행성으로, 생명체가 존재하는 유일한 천체입니다.'
                }
            },
            {
                name: '화성',
                color: '#C1440E',
                radius: 10,
                distance: 220,
                angle: 135,
                speed: 0.01,
                info: {
                    type: '암석 행성',
                    diameter: '6,780 km',
                    mass: '6.39 × 10^23 kg',
                    distance: '227.9 × 10^6 km',
                    description: '붉은 행성으로 불리며, 과거에 물이 존재했을 가능성이 높습니다.'
                }
            },
            {
                name: '목성',
                color: '#D8CA9D',
                radius: 25,
                distance: 320,
                angle: 180,
                speed: 0.008,
                info: {
                    type: '가스 거대 행성',
                    diameter: '139,820 km',
                    mass: '1.898 × 10^27 kg',
                    distance: '778.5 × 10^6 km',
                    description: '태양계에서 가장 큰 행성으로, 대적점이라는 거대한 폭풍이 특징입니다.'
                }
            },
            {
                name: '토성',
                color: '#FAD5A5',
                radius: 22,
                distance: 420,
                angle: 225,
                speed: 0.006,
                info: {
                    type: '가스 거대 행성',
                    diameter: '116,460 km',
                    mass: '5.683 × 10^26 kg',
                    distance: '1.434 × 10^9 km',
                    description: '아름다운 고리로 유명한 행성으로, 수많은 위성을 가지고 있습니다.'
                }
            },
            {
                name: '천왕성',
                color: '#4FD0E7',
                radius: 18,
                distance: 520,
                angle: 270,
                speed: 0.004,
                info: {
                    type: '얼음 거대 행성',
                    diameter: '50,724 km',
                    mass: '8.681 × 10^25 kg',
                    distance: '2.871 × 10^9 km',
                    description: '축이 기울어져 있어 옆으로 누워서 공전하는 독특한 행성입니다.'
                }
            },
            {
                name: '해왕성',
                color: '#4B70DD',
                radius: 17,
                distance: 620,
                angle: 315,
                speed: 0.003,
                info: {
                    type: '얼음 거대 행성',
                    diameter: '49,244 km',
                    mass: '1.024 × 10^26 kg',
                    distance: '4.495 × 10^9 km',
                    description: '태양계에서 가장 바깥쪽에 있는 행성으로, 강력한 바람이 특징입니다.'
                }
            }
        ];
    }
    
    setupEventListeners() {
        // 일시정지 버튼
        document.getElementById('pauseBtn').addEventListener('click', () => {
            this.isPaused = !this.isPaused;
            document.getElementById('pauseBtn').textContent = this.isPaused ? '재생' : '일시정지';
        });
        
        // 재시작 버튼
        document.getElementById('resetBtn').addEventListener('click', () => {
            this.time = 0;
            this.planets.forEach(planet => {
                planet.angle = planet.name === '태양' ? 0 : Math.random() * 360;
            });
        });
        
        // 속도 조절
        document.getElementById('speedSlider').addEventListener('input', (e) => {
            this.speed = parseFloat(e.target.value);
            document.getElementById('speedValue').textContent = this.speed + 'x';
        });
        
        // 캔버스 클릭 이벤트
        this.canvas.addEventListener('click', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            this.handleClick(x, y);
        });
        
        // 캔버스 마우스 이벤트
        this.canvas.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            this.handleMouseMove(x, y);
        });
    }
    
    handleClick(x, y) {
        const clickedPlanet = this.getPlanetAtPosition(x, y);
        if (clickedPlanet) {
            this.selectedPlanet = clickedPlanet;
            this.updatePlanetInfo(clickedPlanet);
        }
    }
    
    handleMouseMove(x, y) {
        const planet = this.getPlanetAtPosition(x, y);
        this.canvas.style.cursor = planet ? 'pointer' : 'crosshair';
    }
    
    getPlanetAtPosition(x, y) {
        for (let planet of this.planets) {
            const planetX = this.centerX + Math.cos(planet.angle * Math.PI / 180) * planet.distance;
            const planetY = this.centerY + Math.sin(planet.angle * Math.PI / 180) * planet.distance;
            
            const distance = Math.sqrt((x - planetX) ** 2 + (y - planetY) ** 2);
            if (distance <= planet.radius + 5) {
                return planet;
            }
        }
        return null;
    }
    
    updatePlanetInfo(planet) {
        const infoPanel = document.getElementById('planetInfo');
        infoPanel.innerHTML = `
            <h4 style="color: ${planet.color}; margin-bottom: 10px;">${planet.name}</h4>
            <div class="planet-details">
                <div><strong>유형:</strong> ${planet.info.type}</div>
                <div><strong>직경:</strong> ${planet.info.diameter}</div>
                <div><strong>질량:</strong> ${planet.info.mass}</div>
                ${planet.info.distance ? `<div><strong>태양으로부터의 거리:</strong> ${planet.info.distance}</div>` : ''}
                ${planet.info.temperature ? `<div><strong>표면 온도:</strong> ${planet.info.temperature}</div>` : ''}
            </div>
            <p style="margin-top: 15px; font-style: italic;">${planet.info.description}</p>
        `;
    }
    
    drawOrbit(planet) {
        if (planet.distance > 0) {
            this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
            this.ctx.lineWidth = 1;
            this.ctx.beginPath();
            this.ctx.arc(this.centerX, this.centerY, planet.distance, 0, 2 * Math.PI);
            this.ctx.stroke();
        }
    }
    
    drawPlanet(planet) {
        const x = this.centerX + Math.cos(planet.angle * Math.PI / 180) * planet.distance;
        const y = this.centerY + Math.sin(planet.angle * Math.PI / 180) * planet.distance;
        
        // 궤도 그리기
        this.drawOrbit(planet);
        
        // 행성 그리기
        this.ctx.beginPath();
        this.ctx.arc(x, y, planet.radius, 0, 2 * Math.PI);
        
        // 그라데이션 효과
        const gradient = this.ctx.createRadialGradient(x, y, 0, x, y, planet.radius);
        gradient.addColorStop(0, planet.color);
        gradient.addColorStop(1, this.darkenColor(planet.color, 0.3));
        
        this.ctx.fillStyle = gradient;
        this.ctx.fill();
        
        // 테두리
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
        
        // 선택된 행성 강조
        if (this.selectedPlanet === planet) {
            this.ctx.strokeStyle = '#FFD700';
            this.ctx.lineWidth = 3;
            this.ctx.stroke();
        }
        
        // 행성 이름 표시
        this.ctx.fillStyle = 'white';
        this.ctx.font = '12px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(planet.name, x, y + planet.radius + 20);
    }
    
    drawSun() {
        const sun = this.planets[0];
        
        // 태양 빛 효과
        const gradient = this.ctx.createRadialGradient(
            this.centerX, this.centerY, 0,
            this.centerX, this.centerY, sun.radius * 2
        );
        gradient.addColorStop(0, '#FFD700');
        gradient.addColorStop(0.3, 'rgba(255, 215, 0, 0.8)');
        gradient.addColorStop(0.7, 'rgba(255, 215, 0, 0.3)');
        gradient.addColorStop(1, 'rgba(255, 215, 0, 0)');
        
        this.ctx.fillStyle = gradient;
        this.ctx.beginPath();
        this.ctx.arc(this.centerX, this.centerY, sun.radius * 2, 0, 2 * Math.PI);
        this.ctx.fill();
        
        // 태양 본체
        this.ctx.beginPath();
        this.ctx.arc(this.centerX, this.centerY, sun.radius, 0, 2 * Math.PI);
        this.ctx.fillStyle = sun.color;
        this.ctx.fill();
        
        // 태양 테두리
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
        this.ctx.lineWidth = 3;
        this.ctx.stroke();
    }
    
    darkenColor(color, factor) {
        const hex = color.replace('#', '');
        const r = Math.max(0, parseInt(hex.substr(0, 2), 16) * (1 - factor));
        const g = Math.max(0, parseInt(hex.substr(2, 2), 16) * (1 - factor));
        const b = Math.max(0, parseInt(hex.substr(4, 2), 16) * (1 - factor));
        return `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
    }
    
    update() {
        if (!this.isPaused) {
            this.time += 0.016 * this.speed; // 60 FPS 기준
            
            this.planets.forEach(planet => {
                if (planet.name !== '태양') {
                    planet.angle += planet.speed * this.speed;
                    if (planet.angle >= 360) {
                        planet.angle -= 360;
                    }
                }
            });
        }
    }
    
    draw() {
        // 캔버스 초기화
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // 배경 별들
        this.drawStars();
        
        // 태양 그리기
        this.drawSun();
        
        // 행성들 그리기
        this.planets.slice(1).forEach(planet => {
            this.drawPlanet(planet);
        });
    }
    
    drawStars() {
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        for (let i = 0; i < 100; i++) {
            const x = Math.random() * this.canvas.width;
            const y = Math.random() * this.canvas.height;
            const size = Math.random() * 2;
            
            this.ctx.beginPath();
            this.ctx.arc(x, y, size, 0, 2 * Math.PI);
            this.ctx.fill();
        }
    }
    
    animate() {
        this.update();
        this.draw();
        requestAnimationFrame(() => this.animate());
    }
}

// 페이지 로드 시 시뮬레이션 시작
document.addEventListener('DOMContentLoaded', () => {
    new SolarSystem();
}); 