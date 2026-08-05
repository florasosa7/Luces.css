// --- CONFIGURACIÓN ---
        const strandContainer = document.getElementById('strand');
        const numLights = 60; // Número de luces que queremos generar
        const colors = ['pink', 'cyan', 'green']; // El patrón de repetición

        // --- GENERACIÓN DE LUCES ---
        function generateLights() {
            for (let i = 0; i < numLights; i++) {
                // Crear el elemento de luz
                const lightDiv = document.createElement('div');
                lightDiv.className = 'light';
                
                // Asignar color según el patrón repetitivo
                const colorClass = colors[i % colors.length];
                lightDiv.classList.add(colorClass);

                // Añadir la luz al contenedor
                strandContainer.appendChild(lightDiv);
            }
        }

        // --- LÓGICA DEL BOTÓN DE COLOR (Modulador) ---
        const colorModulatorBtn = document.getElementById('color-modulator');
        const paletteDesc = document.getElementById('current-palette-desc');
        
        let paletteIndex = 0;

        // Definimos diferentes paletas de colores
        const palettes = [
            { name: "Original", colors: { pink: "#f80099", cyan: "#00e0f8", green: "#00f89d" } },
            { name: "Cálida de Navidad", colors: { pink: "#f8d000", cyan: "#f80000", green: "#24ff00" } }, // Oro, Rojo, Verde Intenso
            { name: "Invernal", colors: { pink: "#ff6fff", cyan: "#ffffff", green: "#a0ffff" } }, // Rosa Suave, Blanco, Cyan Ártico
            { name: "Fiesta Neón", colors: { pink: "#ff00ff", cyan: "#00ff00", green: "#ff7700" } }  // Magenta, Lima, Naranja
        ];

        function changePalette() {
            paletteIndex = (paletteIndex + 1) % palettes.length;
            const currentPalette = palettes[paletteIndex];

            // Actualizamos las variables CSS en el documento
            const root = document.documentElement;
            root.style.setProperty('--color-pink', currentPalette.colors.pink);
            root.style.setProperty('--color-cyan', currentPalette.colors.cyan);
            root.style.setProperty('--color-green', currentPalette.colors.green);

            // Actualizamos la descripción del botón
            paletteDesc.innerText = `Paleta Actual: ${currentPalette.name}`;
            
            // Un pequeño efecto de feedback visual en el botón
            colorModulatorBtn.style.boxShadow = `0 0 15px 3px ${currentPalette.colors.cyan}`;
            setTimeout(() => { colorModulatorBtn.style.boxShadow = ''; }, 300);
        }

        // --- INICIALIZACIÓN ---
        generateLights(); // Creamos las luces al cargar la página
        colorModulatorBtn.addEventListener('click', changePalette);