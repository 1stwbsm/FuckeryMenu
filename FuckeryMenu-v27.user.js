// ==UserScript==
// @name         FuckeryMenu
// @namespace    http://tampermonkey.net/
// @version      v27
// @description  Injector modmenu
// @author       1st
// @match        *://*/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';
    (() => {
  if (window.fuckeryLoaded) {
    if (window.__FuckeryMenu) {
      window.__FuckeryMenu.destroy();
      return;
    }
  }

  window.fuckeryLoaded = true;

  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => Array.from(root.querySelectorAll(s));
  const el = (tag, opts={}) => {
    const n = document.createElement(tag);
    if(opts.cls) n.className = opts.cls;
    if(opts.text) n.textContent = opts.text;
    if(opts.html) n.innerHTML = opts.html;
    if(opts.attrs) Object.entries(opts.attrs).forEach(([k,v]) => n.setAttribute(k,v));
    return n;
  };
  const clamp = (v,a,b) => Math.min(b,Math.max(a,v));
  const rand = (min,max) => Math.floor(Math.random()*(max-min+1))+min;
  const randColor = () => `rgb(${rand(0,255)},${rand(0,255)},${rand(0,255)})`;
  const randText = (len=8) => Array.from({length:len},()=>String.fromCharCode(rand(97,122))).join('');
  const snapshot = new Map();

  // Button helper function
  const mkBtn = (text) => {
    const btn = el('button', {text});
    Object.assign(btn.style, {
      padding: '8px 12px',
      margin: '2px 0',
      border: '1px solid #ddd',
      borderRadius: '4px',
      background: '#f8f9fa',
      color: '#333',
      cursor: 'pointer',
      fontSize: '13px',
      width: '100%',
      textAlign: 'left'
    });
    // Remove hover event listeners
    return btn;
  };

  // Helper to check if element is part of FuckeryMenu or Michael Cheese
  const isFuckeryElement = (element) => {
    if (!element || !element.closest) return false;
    return element.closest('#__FuckeryMenuPanel') !== null ||
           element.classList.contains('michael-cheese') ||
           element.id === '__FuckeryMenuPanel';
  };

  // Get all non-FuckeryMenu elements
  const getNonFuckeryElements = (selector = '*') => {
    return $$(selector).filter(el => !isFuckeryElement(el));
  };

  // Michael Cheese functionality
  let michaelCheeseCount = 0;

  function spawnMichaelCheese() {
    const cheese = el('img');
    cheese.src = 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.explicit.bing.net%2Fth%2Fid%2FOIP.ufJ9cVo0OzR5lVkykmoeRQHaFj%3Fpid%3DApi&f=1&ipt=0f5ef3810630f117c6dbc45613341c06e298bce6a29dce2552f73bba9968d5a6&ipo=images';
    cheese.classList.add('michael-cheese');
    Object.assign(cheese.style, {
      position: 'fixed',
      width: '80px',
      height: '60px',
      zIndex: '2147483640',
      left: Math.random() * (window.innerWidth - 80) + 'px',
      top: Math.random() * (window.innerHeight - 60) + 'px',
      pointerEvents: 'none',
      imageRendering: 'pixelated'
    });

    let x = parseFloat(cheese.style.left);
    let y = parseFloat(cheese.style.top);
    let dx = (Math.random() - 0.5) * 4;
    let dy = (Math.random() - 0.5) * 4;

    function moveCheese() {
      x += dx;
      y += dy;

      // Bounce off walls
      if (x <= 0 || x >= window.innerWidth - 80) dx = -dx;
      if (y <= 0 || y >= window.innerHeight - 60) dy = -dy;

      x = Math.max(0, Math.min(window.innerWidth - 80, x));
      y = Math.max(0, Math.min(window.innerHeight - 60, y));

      cheese.style.left = x + 'px';
      cheese.style.top = y + 'px';

      // Check for collisions with non-FuckeryMenu elements
      const rect = cheese.getBoundingClientRect();
      const elements = document.elementsFromPoint(rect.left + 40, rect.top + 30);

      elements.forEach(el => {
        if (!isFuckeryElement(el) && el !== document.body && el !== document.documentElement) {
          // Chaos effects on collision
          if (Math.random() > 0.7) {
            if (el.style) {
              el.style.transform = `rotate(${Math.random() * 360}deg) scale(${0.5 + Math.random()})`;
              el.style.backgroundColor = randColor();
              el.style.color = randColor();
            }
            if (el.textContent && Math.random() > 0.8) {
              el.textContent = 'MICHAEL CHEESE WAS HERE';
            }
          }
        }
      });

      if (document.body.contains(cheese)) {
        requestAnimationFrame(moveCheese);
      }
    }

    document.body.appendChild(cheese);
    requestAnimationFrame(moveCheese);

    // Auto-remove after 30 seconds
    setTimeout(() => {
      if (document.body.contains(cheese)) {
        cheese.remove();
      }
    }, 30000);
  }

  function chaosMode() {
    // Multiple random effects happening rapidly
    const effects = [
      () => getNonFuckeryElements().forEach(n => {
        if(n instanceof HTMLElement && Math.random() > 0.8){
          n.style.backgroundColor = randColor();
          n.style.color = randColor();
          n.style.transform = `rotate(${Math.random()*360}deg)`
        }
      }),
      () => getNonFuckeryElements().forEach(n => {
        if(n instanceof HTMLElement && Math.random() > 0.9){
          n.style.animation = 'fuckery-shake 0.1s ease-in-out infinite';
        }
      }),
      () => getNonFuckeryElements().forEach(n => {
        if(n.nodeType === 3 && n.textContent.trim() && Math.random() > 0.95){
          n.textContent = randText(n.textContent.length);
        }
      }),
      () => {
        const body = getNonFuckeryElements('body')[0];
        if (body) body.style.filter = `hue-rotate(${Math.random()*360}deg) saturate(${1+Math.random()*2})`
      }
    ];

    let chaosInterval = setInterval(() => {
      const effect = effects[Math.floor(Math.random() * effects.length)];
      effect();
    }, 100);

    // Stop chaos after 10 seconds
    setTimeout(() => {
      clearInterval(chaosInterval);
    }, 10000);
  }

  function rickroll() {
    // Create rickroll overlay
    const overlay = el('div');
    Object.assign(overlay.style, {
      position: 'fixed',
      top: '0',
      left: '0',
      width: '100vw',
      height: '100vh',
      backgroundColor: 'rgba(0,0,0,0.9)',
      zIndex: '2147483645',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'column'
    });

    const video = el('iframe');
    video.src = 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1';
    Object.assign(video.style, {
      width: '80vw',
      height: '60vh',
      border: 'none'
    });

    const closeBtn = el('button', {text: 'Close (You got rickrolled!)'});
    Object.assign(closeBtn.style, {
      marginTop: '20px',
      padding: '10px 20px',
      backgroundColor: '#ff4444',
      color: 'white',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      fontSize: '16px'
    });

    closeBtn.addEventListener('click', () => overlay.remove());

    overlay.appendChild(video);
    overlay.appendChild(closeBtn);
    document.body.appendChild(overlay);

    // Auto-close after 30 seconds
    setTimeout(() => {
      if (document.body.contains(overlay)) {
        overlay.remove();
      }
    }, 30000);
  }

  // New functions
  function nuke() {
    getNonFuckeryElements().forEach(el => {
      if (el !== document.body && el !== document.documentElement) {
        el.remove();
      }
    });
  }

  function runFromMouse() {
    let mouseX = 0, mouseY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    getNonFuckeryElements().forEach(el => {
      if (!(el instanceof HTMLElement) || el === document.body || el === document.documentElement) return;

      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distance = Math.sqrt((mouseX - centerX) ** 2 + (mouseY - centerY) ** 2);

      if (distance < 200) {
        const angle = Math.atan2(centerY - mouseY, centerX - mouseX);
        const force = Math.max(0, 200 - distance) / 200;
        const moveX = Math.cos(angle) * force * 50;
        const moveY = Math.sin(angle) * force * 50;

        el.style.transform = `translate(${moveX}px, ${moveY}px)`
        el.style.transition = 'transform 0.3s ease-out';
      }
    });
  }

  function invertText() {
    getNonFuckeryElements().forEach(el => {
      if (el.nodeType === 3 && el.textContent.trim()) {
        el.textContent = el.textContent.split('').reverse().join('');
      }
    });
  }

  function gibberish() {
    getNonFuckeryElements().forEach(el => {
      if (el.nodeType === 3 && el.textContent.trim()) {
        el.textContent = randText(el.textContent.length);
      }
    });
  }

  function deleteEverything() {
    if (confirm('This will delete everything on the page except FuckeryMenu. Continue?')) {
      getNonFuckeryElements().forEach(el => {
        if (el !== document.body && el !== document.documentElement) {
          el.remove();
        }
      });
      document.body.innerHTML = '<h1 style="text-align:center;color:red;font-size:3rem;margin-top:20vh;">EVERYTHING HAS BEEN DELETED LOL</h1>' + document.getElementById('__FuckeryMenuPanel').outerHTML;
    }
  }

  function discordPingNuke() {
    const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSSJz/HJdSUELYPK89aZTQwOUqrl9rJgHAU5j9n3uXMrBSl+zfDajTkHEWS56t6iUg0KRp/h+6hVEwdAlN/1uHAiBC+BzvLZjjkJDWHI7eClVBAJQ5zd/qhOFAg8ltXztXArBDCG1/TUdDIGF2XJ7OObVhELRZ/g9atOFQU8l9rycXMrBSiB0fPVhTYJEV/A6+SdTwwKRpvf7KhWFws5lNfw1nkxBS+G2fTPeTMGFGrN7OGZD');

    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        audio.cloneNode().play().catch(() => {});
      }, i * 100);
    }

    // Visual notification spam
    for (let i = 0; i < 15; i++) {
      setTimeout(() => {
        const notif = el('div');
        notif.innerHTML = '🔔 Discord ping!';
        Object.assign(notif.style, {
          position: 'fixed',
          top: Math.random() * window.innerHeight + 'px',
          left: Math.random() * window.innerWidth + 'px',
          background: '#5865f2',
          color: 'white',
          padding: '10px 20px',
          borderRadius: '20px',
          zIndex: '2147483640',
          fontSize: '16px',
          fontWeight: 'bold',
          animation: 'fuckery-bounce 0.5s ease-in-out 3'
        });
        document.body.appendChild(notif);
        setTimeout(() => notif.remove(), 2000);
      }, i * 200);
    }
  }

  function glitches() {
    getNonFuckeryElements().forEach(el => {
      if (!(el instanceof HTMLElement)) return;

      setInterval(() => {
        if (Math.random() > 0.7) {
          el.style.transform = `translate(${rand(-5, 5)}px, ${rand(-5, 5)}px) skew(${rand(-2, 2)}deg)`;
          el.style.filter = `hue-rotate(${rand(0, 360)}deg) contrast(${rand(50, 200)}%)`;

          setTimeout(() => {
            el.style.transform = '';
            el.style.filter = '';
          }, rand(50, 200));
        }
      }, rand(100, 500));
    });
  }

  function pureChaos() {
    // Combine multiple effects
    setInterval(() => {
      const effects = [
        () => getNonFuckeryElements().forEach(n => {
          if(n instanceof HTMLElement && Math.random() > 0.9){
            n.style.backgroundColor = randColor();
            n.style.color = randColor();
            n.style.transform = `rotate(${Math.random()*360}deg) scale(${0.5 + Math.random()})`;
          }
        }),
        () => getNonFuckeryElements().forEach(n => {
          if(n.nodeType === 3 && n.textContent.trim() && Math.random() > 0.95){
            n.textContent = randText(n.textContent.length);
          }
        }),
        () => {
          document.body.style.filter = `hue-rotate(${Math.random()*360}deg) saturate(${1+Math.random()*3}) brightness(${0.5+Math.random()})`;
        },
        () => spawnMichaelCheese(),
        () => {
          getNonFuckeryElements().forEach(n => {
            if(n instanceof HTMLElement && Math.random() > 0.8){
              n.style.animation = 'fuckery-shake 0.1s ease-in-out infinite';
            }
          });
        }
      ];

      const effect = effects[Math.floor(Math.random() * effects.length)];
      effect();
    }, 50);
  }

  // Add keyboard shortcut listener
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.altKey && e.key === 'F') {
      e.preventDefault();
      if (document.getElementById('__FuckeryMenuPanel')) {
        // If menu exists, close it
        if (window.__FuckeryMenu) {
          window.__FuckeryMenu.destroy();
        }
      } else {
        // If menu doesn't exist, create it
        initFuckeryMenuPanel();
      }
    }
  });

  function initFuckeryMenuPanel() {
    const container = el('div',{attrs:{id:'__FuckeryMenuPanel'}});
    Object.assign(container.style,{
      position:'fixed', right:'12px', bottom:'12px', width:'480px', height:'60vh',
      background:'#ffffff', border:'1px solid #ddd', borderRadius:'8px', boxShadow:'0 8px 32px rgba(0,0,0,0.12)',
      zIndex:2147483647, display:'flex', flexDirection:'column', fontFamily:'system-ui, sans-serif', color:'#333', overflow:'hidden'
    });

    const header = el('div');
    Object.assign(header.style,{padding:'12px', cursor:'move', display:'flex', justifyContent:'space-between', alignItems:'center', borderBottom:'1px solid #eee', background:'#fafafa'});
    header.innerHTML = '<strong>FuckeryMenu</strong>';
    const closeBtn = el('button',{text:'✕'});
    Object.assign(closeBtn.style,{background:'transparent',border:'1px solid #ccc',color:'#666',padding:'4px 8px',cursor:'pointer',borderRadius:'4px'});
    closeBtn.addEventListener('click',() => {container.remove(); delete window.__FuckeryMenu;});
    header.appendChild(closeBtn);
    container.appendChild(header);

    // Drag functionality
    (function drag(target, handle){
      let down=false, startX=0, startY=0, startR=0, startB=0;
      handle.addEventListener('mousedown',e => {
        down=true; startX=e.clientX; startY=e.clientY;
        startR=parseFloat(getComputedStyle(target).right)||12; startB=parseFloat(getComputedStyle(target).bottom)||12;
        document.body.style.userSelect='none';
      });
      window.addEventListener('mousemove',e => {
        if(!down) return;
        target.style.right=(startR-(e.clientX-startX))+'px';
        target.style.bottom=(startB-(e.clientY-startY))+'px';
      });
      window.addEventListener('mouseup',() => {down=false; document.body.style.userSelect='';});
    })(container,header);

    const content = el('div');
    Object.assign(content.style,{display:'flex',flex:'1 1 auto',gap:'12px',padding:'12px',overflow:'hidden'});

    const actionsCol = el('div');
    Object.assign(actionsCol.style,{flex:'1 1 auto',display:'flex',flexDirection:'column',gap:'8px',overflow:'hidden'});

    // Remove tabs, just show actions
    const actionsContent = el('div');
    Object.assign(actionsContent.style,{flex:'1 1 auto',overflow:'auto',border:'1px solid #ddd',borderRadius:'4px',padding:'8px',background:'#fafafa'});
    actionsCol.appendChild(actionsContent);

    // REPL
    const replWrap = el('div');
    replWrap.style.display = 'flex';
    replWrap.style.flexDirection = 'column';
    replWrap.style.gap = '8px';
    const replTextarea = el('textarea');
    replTextarea.placeholder = 'JavaScript REPL - Type code and click Run';
    Object.assign(replTextarea.style,{width:'100%',height:'110px',resize:'vertical',padding:'8px',borderRadius:'4px',border:'1px solid #ddd',background:'#fff',color:'#333',fontFamily:'monospace'});
    const replBtns = el('div');
    replBtns.style.display = 'flex';
    replBtns.style.gap = '8px';
    const replRun = mkBtn('Run');
    const replClear = mkBtn('Clear');
    const replConsole = mkBtn('Console');

    replRun.addEventListener('click',() => {
      try{
        const result = (new Function(replTextarea.value))();
        alert('Result: ' + result);
      }catch(e){
        alert('Error: ' + e);
      }
    });
    replClear.addEventListener('click',() => replTextarea.value = '');
    replConsole.addEventListener('click',() => console.log('FuckeryMenu: Use browser console for detailed output'));

    replBtns.appendChild(replRun);
    replBtns.appendChild(replClear);
    replBtns.appendChild(replConsole);

    replWrap.appendChild(replTextarea);
    replWrap.appendChild(replBtns);
    actionsCol.appendChild(replWrap);

    content.appendChild(actionsCol);
    container.appendChild(content);

    document.documentElement.appendChild(container);

    // Render actions only
    function renderActions(){
      actionsContent.innerHTML = '';
      const list = el('div');
      Object.assign(list.style,{display:'flex',flexDirection:'column',gap:'6px'});

      // Destructive Actions
      const destructiveHeader = el('div', {text: 'Destructive Actions'});
      destructiveHeader.style.fontWeight = '600';
      destructiveHeader.style.marginBottom = '4px';
      destructiveHeader.style.color = '#ff0000';
      list.appendChild(destructiveHeader);

      const nukeBtn = mkBtn('☢️ NUKE');
      nukeBtn.style.backgroundColor = '#ff0000';
      nukeBtn.style.color = 'white';
      nukeBtn.addEventListener('click', nuke);
      list.appendChild(nukeBtn);

      const deleteBtn = mkBtn('💀 Delete Everything LOL');
      deleteBtn.style.backgroundColor = '#cc0000';
      deleteBtn.style.color = 'white';
      deleteBtn.addEventListener('click', deleteEverything);
      list.appendChild(deleteBtn);

      const pureBtn = mkBtn('🌪️ PURE CHAOS');
      pureBtn.style.backgroundColor = '#8b0000';
      pureBtn.style.color = 'white';
      pureBtn.addEventListener('click', pureChaos);
      list.appendChild(pureBtn);

      // Special Actions
      const specialHeader = el('div', {text: 'Special Actions'});
      specialHeader.style.fontWeight = '600';
      specialHeader.style.marginBottom = '4px';
      specialHeader.style.color = '#ff4444';
      specialHeader.style.marginTop = '12px';
      list.appendChild(specialHeader);

      const chaosBtn = mkBtn('🌪️ CHAOS MODE');
      chaosBtn.style.backgroundColor = '#ff4444';
      chaosBtn.style.color = 'white';
      chaosBtn.addEventListener('click', chaosMode);
      list.appendChild(chaosBtn);

      const rickrollBtn = mkBtn('🎵 Rickroll');
      rickrollBtn.style.backgroundColor = '#4444ff';
      rickrollBtn.style.color = 'white';
      rickrollBtn.addEventListener('click', rickroll);
      list.appendChild(rickrollBtn);

      const cheeseBtn = mkBtn('🧀 Call Michael Cheese');
      cheeseBtn.style.backgroundColor = '#ffaa00';
      cheeseBtn.style.color = 'white';
      cheeseBtn.addEventListener('click', spawnMichaelCheese);
      list.appendChild(cheeseBtn);

      const runBtn = mkBtn('🏃 Run from Mouse');
      runBtn.style.backgroundColor = '#00aa44';
      runBtn.style.color = 'white';
      runBtn.addEventListener('click', runFromMouse);
      list.appendChild(runBtn);

      const pingBtn = mkBtn('🔔 Discord Ping Nuke');
      pingBtn.style.backgroundColor = '#5865f2';
      pingBtn.style.color = 'white';
      pingBtn.addEventListener('click', discordPingNuke);
      list.appendChild(pingBtn);

      const glitchBtn = mkBtn('⚡ Glitches');
      glitchBtn.style.backgroundColor = '#aa00aa';
      glitchBtn.style.color = 'white';
      glitchBtn.addEventListener('click', glitches);
      list.appendChild(glitchBtn);

      // Text Effects
      const textHeader = el('div', {text: 'Text Effects'});
      textHeader.style.fontWeight = '600';
      textHeader.style.marginTop = '12px';
      textHeader.style.marginBottom = '4px';
      list.appendChild(textHeader);

      const invertBtn = mkBtn('🔄 Invert Text');
      invertBtn.addEventListener('click', invertText);
      list.appendChild(invertBtn);

      const gibberishBtn = mkBtn('🎲 Gibberish');
      gibberishBtn.addEventListener('click', gibberish);
      list.appendChild(gibberishBtn);

      const randomText = mkBtn('Random Text');
      randomText.addEventListener('click',() => {
        getNonFuckeryElements().forEach(n => {
          if(n.nodeType === 3 && n.textContent.trim()){
            n.textContent = randText(n.textContent.length);
          }
        });
      });
      list.appendChild(randomText);

      const uppercase = mkBtn('ALL CAPS');
      uppercase.addEventListener('click',() => {
        getNonFuckeryElements().forEach(n => {
          if(n instanceof HTMLElement) n.style.textTransform = 'uppercase';
        });
      });
      list.appendChild(uppercase);

      const comic = mkBtn('Comic Sans Everything');
      comic.addEventListener('click',() => {
        getNonFuckeryElements().forEach(n => {
          if(n instanceof HTMLElement) n.style.fontFamily = 'Comic Sans MS, cursive';
        });
      });
      list.appendChild(comic);

      // Visual Effects
      const visualHeader = el('div', {text: 'Visual Effects'});
      visualHeader.style.fontWeight = '600';
      visualHeader.style.marginTop = '12px';
      visualHeader.style.marginBottom = '4px';
      list.appendChild(visualHeader);

      const randomColors = mkBtn('Random Colors');
      randomColors.addEventListener('click',() => {
        getNonFuckeryElements().forEach(n => {
          if(n instanceof HTMLElement){
            n.style.backgroundColor = randColor();
            n.style.color = randColor();
          }
        });
      });
      list.appendChild(randomColors);

      const rainbow = mkBtn('Rainbow Mode');
      rainbow.addEventListener('click',() => {
        getNonFuckeryElements('body')[0].style.color = `hsl(${(Math.random()*360)%360}, 70%, 50%)`;
      });
      list.appendChild(rainbow);

      const invert = mkBtn('Invert Colors');
      invert.addEventListener('click',() => {
        getNonFuckeryElements('body')[0].style.filter = 'invert(1) hue-rotate(180deg)';
      });
      list.appendChild(invert);

      const grayscale = mkBtn('Grayscale');
      grayscale.addEventListener('click',() => {
        getNonFuckeryElements('body')[0].style.filter = 'grayscale(1)';
      });
      list.appendChild(grayscale);

      const blur = mkBtn('Blur Everything');
      blur.addEventListener('click',() => {
        getNonFuckeryElements().forEach(n => {
          if(n instanceof HTMLElement && n.tagName !== 'BODY'){
            n.style.filter = 'blur(2px)';
          }
        });
      });
      list.appendChild(blur);

      // Animation Effects
      const animHeader = el('div', {text: 'Animations'});
      animHeader.style.fontWeight = '600';
      animHeader.style.marginTop = '12px';
      animHeader.style.marginBottom = '4px';
      list.appendChild(animHeader);

      const spin = mkBtn('Spin All');
      spin.addEventListener('click',() => {
        getNonFuckeryElements().forEach(n => {
          if(n instanceof HTMLElement) n.style.animation = 'fuckery-spin 2s linear infinite';
        });
        if(!$('style[data-fuckery-spin]')){
          const style = el('style');
          style.setAttribute('data-fuckery-spin','true');
          style.textContent = '@keyframes fuckery-spin{to{transform:rotate(360deg)}}';
          document.head.appendChild(style);
        }
      });
      list.appendChild(spin);

      const shake = mkBtn('Shake All');
      shake.addEventListener('click',() => {
        getNonFuckeryElements().forEach(n => {
          if(n instanceof HTMLElement) n.style.animation = 'fuckery-shake 0.5s ease-in-out infinite';
        });
        if(!$('style[data-fuckery-shake]')){
          const style = el('style');
          style.setAttribute('data-fuckery-shake','true');
          style.textContent = '@keyframes fuckery-shake{0%,100%{transform:translateX(0)} 25%{transform:translateX(-5px)} 70%{transform:translateX(5px)}}';
          document.head.appendChild(style);
        }
      });
      list.appendChild(shake);

      const bounce = mkBtn('Bounce All');
      bounce.addEventListener('click',() => {
        getNonFuckeryElements().forEach(n => {
          if(n instanceof HTMLElement) n.style.animation = 'fuckery-bounce 1s ease-in-out infinite';
        });
        if(!$('style[data-fuckery-bounce]')){
          const style = el('style');
          style.setAttribute('data-fuckery-bounce','true');
          style.textContent = '@keyframes fuckery-bounce{0%,100%{transform:translateY(0)} 50%{transform:translateY(-20px)}}';
          document.head.appendChild(style);
        }
      });
      list.appendChild(bounce);

      actionsContent.appendChild(list);
    }

    renderActions();

    window.__FuckeryMenu = {
      destroy: () => {
        container.remove();
        delete window.__FuckeryMenu;
      }
    };
  }

  window.initFuckeryMenu = function(){
    if(!document.getElementById('__FuckeryMenuPanel')){
      initFuckeryMenuPanel();
    }
  };

  // Add global function for developer tools
  window.FMenu = {
    open() {
      if (!document.getElementById('__FuckeryMenuPanel')) {
        initFuckeryMenuPanel();
      }
    },
    close() {
      if (window.__FuckeryMenu) {
        window.__FuckeryMenu.destroy();
      }
    },
    toggle() {
      if (document.getElementById('__FuckeryMenuPanel')) {
        window.FMenu.close();
      } else {
        window.FMenu.open();
      }
    }
  };

  console.log('FuckeryMenu loaded - Press Ctrl+Shift+Alt+F to open or use FMenu.open() in console');
})();
})();