// 200 Gamer Products Database
const productsData = [
    // MONITORES
    { id: 1, category: "Monitores", name: "Monitor Gaming 144Hz 24\"", price: 299.99, stock: 15, image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=300&h=300&fit=crop", nameEs: "Monitor Gaming 144Hz 24\"" },
    { id: 2, category: "Monitores", name: "Monitor Gaming 165Hz 27\"", price: 399.99, stock: 12, image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=300&h=300&fit=crop", nameEs: "Monitor Gaming 165Hz 27\"" },
    { id: 3, category: "Monitores", name: "Monitor 4K 60Hz 32\"", price: 599.99, stock: 8, image: "https://images.unsplash.com/photo-1559056199-641a0ac8b3f7?w=300&h=300&fit=crop", nameEs: "Monitor 4K 60Hz 32\"" },
    { id: 4, category: "Monitores", name: "Monitor IPS 1440p 144Hz", price: 449.99, stock: 10, image: "https://images.unsplash.com/photo-1572437884220-37fb6e8e2d6f?w=300&h=300&fit=crop", nameEs: "Monitor IPS 1440p 144Hz" },
    { id: 5, category: "Monitores", name: "Monitor Curvo 34\" 144Hz", price: 699.99, stock: 6, image: "https://images.unsplash.com/photo-1608889335941-32ac5f2041b9?w=300&h=300&fit=crop", nameEs: "Monitor Curvo 34\" 144Hz" },
    { id: 6, category: "Monitores", name: "Monitor Gaming 240Hz 27\"", price: 799.99, stock: 5, image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=300&h=300&fit=crop", nameEs: "Monitor Gaming 240Hz 27\"" },
    { id: 7, category: "Monitores", name: "Monitor 144Hz 1ms TN", price: 279.99, stock: 20, image: "https://images.unsplash.com/photo-1554225311-beeb415c15fa?w=300&h=300&fit=crop", nameEs: "Monitor 144Hz 1ms TN" },
    { id: 8, category: "Monitores", name: "Monitor Dual Setup 144Hz", price: 559.98, stock: 4, image: "https://images.unsplash.com/photo-1586717014923-2f32ff4d4fbc?w=300&h=300&fit=crop", nameEs: "Monitor Dual Setup 144Hz" },

    // TECLADOS
    { id: 9, category: "Teclados", name: "Teclado Mecánico RGB", price: 149.99, stock: 25, image: "https://images.unsplash.com/photo-1587829191301-41f1840effd9?w=300&h=300&fit=crop", nameEs: "Teclado Mecánico RGB" },
    { id: 10, category: "Teclados", name: "Teclado Gamer Inalámbrico", price: 89.99, stock: 30, image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=300&h=300&fit=crop", nameEs: "Teclado Gamer Inalámbrico" },
    { id: 11, category: "Teclados", name: "Teclado 60% Mecánico", price: 129.99, stock: 18, image: "https://images.unsplash.com/photo-1595225476433-0fbc27113d5f?w=300&h=300&fit=crop", nameEs: "Teclado 60% Mecánico" },
    { id: 12, category: "Teclados", name: "Teclado Cherry MX", price: 199.99, stock: 12, image: "https://images.unsplash.com/photo-1587829191351-18e67eaf0b19?w=300&h=300&fit=crop", nameEs: "Teclado Cherry MX" },
    { id: 13, category: "Teclados", name: "Teclado Membrana RGB", price: 59.99, stock: 35, image: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=300&h=300&fit=crop", nameEs: "Teclado Membrana RGB" },
    { id: 14, category: "Teclados", name: "Teclado Mecánico Inalámbrico", price: 169.99, stock: 14, image: "https://images.unsplash.com/photo-1598872657276-bc9aead14720?w=300&h=300&fit=crop", nameEs: "Teclado Mecánico Inalámbrico" },
    { id: 15, category: "Teclados", name: "Teclado Compacto 75%", price: 119.99, stock: 22, image: "https://images.unsplash.com/photo-1620457065066-b1b2a1e2e2a7?w=300&h=300&fit=crop", nameEs: "Teclado Compacto 75%" },
    { id: 16, category: "Teclados", name: "Teclado Mecánico Personalizable", price: 179.99, stock: 9, image: "https://images.unsplash.com/photo-1595225476443-0fbc27113d5f?w=300&h=300&fit=crop", nameEs: "Teclado Mecánico Personalizable" },

    // RATONES
    { id: 17, category: "Ratones", name: "Ratón Gaming 16000 DPI", price: 79.99, stock: 28, image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=300&h=300&fit=crop", nameEs: "Ratón Gaming 16000 DPI" },
    { id: 18, category: "Ratones", name: "Ratón Inalámbrico RGB", price: 99.99, stock: 20, image: "https://images.unsplash.com/photo-1614613535308-eb5fbd8952f7?w=300&h=300&fit=crop", nameEs: "Ratón Inalámbrico RGB" },
    { id: 19, category: "Ratones", name: "Ratón Ergonómico", price: 69.99, stock: 32, image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=300&h=300&fit=crop", nameEs: "Ratón Ergonómico" },
    { id: 20, category: "Ratones", name: "Ratón con Cable Profesional", price: 59.99, stock: 24, image: "https://images.unsplash.com/photo-1598872657276-bc9aead14720?w=300&h=300&fit=crop", nameEs: "Ratón con Cable Profesional" },
    { id: 21, category: "Ratones", name: "Ratón Gaming Liviano", price: 89.99, stock: 18, image: "https://images.unsplash.com/photo-1589829085008-c6c99b6915a7?w=300&h=300&fit=crop", nameEs: "Ratón Gaming Liviano" },
    { id: 22, category: "Ratones", name: "Ratón Modelado para Palma", price: 109.99, stock: 15, image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=300&h=300&fit=crop", nameEs: "Ratón Modelado para Palma" },
    { id: 23, category: "Ratones", name: "Ratón Ambidiestro", price: 74.99, stock: 26, image: "https://images.unsplash.com/photo-1614613535308-eb5fbd8952f7?w=300&h=300&fit=crop", nameEs: "Ratón Ambidiestro" },
    { id: 24, category: "Ratones", name: "Ratón MMO 12 Botones", price: 119.99, stock: 10, image: "https://images.unsplash.com/photo-1589829085008-c6c99b6915a7?w=300&h=300&fit=crop", nameEs: "Ratón MMO 12 Botones" },

    // AURICULARES
    { id: 25, category: "Auriculares", name: "Auriculares Gaming 7.1", price: 149.99, stock: 22, image: "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=300&h=300&fit=crop", nameEs: "Auriculares Gaming 7.1" },
    { id: 26, category: "Auriculares", name: "Auriculares Inalámbricos", price: 199.99, stock: 18, image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=300&h=300&fit=crop", nameEs: "Auriculares Inalámbricos" },
    { id: 27, category: "Auriculares", name: "Auriculares USB Estéreo", price: 89.99, stock: 30, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop", nameEs: "Auriculares USB Estéreo" },
    { id: 28, category: "Auriculares", name: "Auriculares Cancelación Ruido", price: 249.99, stock: 12, image: "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=300&h=300&fit=crop", nameEs: "Auriculares Cancelación Ruido" },
    { id: 29, category: "Auriculares", name: "Auriculares Beam Pro", price: 179.99, stock: 16, image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=300&h=300&fit=crop", nameEs: "Auriculares Beam Pro" },
    { id: 30, category: "Auriculares", name: "Auriculares HyperX Cloud", price: 129.99, stock: 25, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop", nameEs: "Auriculares HyperX Cloud" },
    { id: 31, category: "Auriculares", name: "Auriculares Para FPS", price: 169.99, stock: 14, image: "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=300&h=300&fit=crop", nameEs: "Auriculares Para FPS" },
    { id: 32, category: "Auriculares", name: "Auriculares Bluetooth Gaming", price: 99.99, stock: 28, image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=300&h=300&fit=crop", nameEs: "Auriculares Bluetooth Gaming" },

    // ALFOMBRILLAS
    { id: 33, category: "Alfombrillas", name: "Alfombrilla Grande RGB", price: 49.99, stock: 40, image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=300&h=300&fit=crop", nameEs: "Alfombrilla Grande RGB" },
    { id: 34, category: "Alfombrillas", name: "Alfombrilla Velocidad Extrema", price: 39.99, stock: 45, image: "https://images.unsplash.com/photo-1614613535308-eb5fbd8952f7?w=300&h=300&fit=crop", nameEs: "Alfombrilla Velocidad Extrema" },
    { id: 35, category: "Alfombrillas", name: "Alfombrilla Control Precisión", price: 44.99, stock: 38, image: "https://images.unsplash.com/photo-1598872657276-bc9aead14720?w=300&h=300&fit=crop", nameEs: "Alfombrilla Control Precisión" },
    { id: 36, category: "Alfombrillas", name: "Alfombrilla Teclado Grande", price: 59.99, stock: 32, image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=300&h=300&fit=crop", nameEs: "Alfombrilla Teclado Grande" },
    { id: 37, category: "Alfombrillas", name: "Alfombrilla Iluminada", price: 54.99, stock: 28, image: "https://images.unsplash.com/photo-1614613535308-eb5fbd8952f7?w=300&h=300&fit=crop", nameEs: "Alfombrilla Iluminada" },
    { id: 38, category: "Alfombrillas", name: "Alfombrilla Pro Gaming", price: 69.99, stock: 20, image: "https://images.unsplash.com/photo-1598872657276-bc9aead14720?w=300&h=300&fit=crop", nameEs: "Alfombrilla Pro Gaming" },
    { id: 39, category: "Alfombrillas", name: "Alfombrilla Estándar", price: 29.99, stock: 50, image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=300&h=300&fit=crop", nameEs: "Alfombrilla Estándar" },
    { id: 40, category: "Alfombrillas", name: "Alfombrilla Extra Grande", price: 79.99, stock: 15, image: "https://images.unsplash.com/photo-1614613535308-eb5fbd8952f7?w=300&h=300&fit=crop", nameEs: "Alfombrilla Extra Grande" },

    // SILLAS
    { id: 41, category: "Sillas", name: "Silla Gaming Premium", price: 499.99, stock: 8, image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=300&h=300&fit=crop", nameEs: "Silla Gaming Premium" },
    { id: 42, category: "Sillas", name: "Silla Ergonómica Ajustable", price: 399.99, stock: 10, image: "https://images.unsplash.com/photo-1598307261357-e14dda46dd88?w=300&h=300&fit=crop", nameEs: "Silla Ergonómica Ajustable" },
    { id: 43, category: "Sillas", name: "Silla Gaming Racing", price: 449.99, stock: 7, image: "https://images.unsplash.com/photo-1606660265514-358ebf3f4ff1?w=300&h=300&fit=crop", nameEs: "Silla Gaming Racing" },
    { id: 44, category: "Sillas", name: "Silla Ejecutiva Gaming", price: 379.99, stock: 9, image: "https://images.unsplash.com/photo-1611016507602-17ba1f09b4dc?w=300&h=300&fit=crop", nameEs: "Silla Ejecutiva Gaming" },
    { id: 45, category: "Sillas", name: "Silla Respaldo Completo", price: 429.99, stock: 6, image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=300&h=300&fit=crop", nameEs: "Silla Respaldo Completo" },
    { id: 46, category: "Sillas", name: "Silla Tela Transpirable", price: 359.99, stock: 11, image: "https://images.unsplash.com/photo-1598307261357-e14dda46dd88?w=300&h=300&fit=crop", nameEs: "Silla Tela Transpirable" },
    { id: 47, category: "Sillas", name: "Silla Piel Sintética", price: 439.99, stock: 8, image: "https://images.unsplash.com/photo-1606660265514-358ebf3f4ff1?w=300&h=300&fit=crop", nameEs: "Silla Piel Sintética" },
    { id: 48, category: "Sillas", name: "Silla Compacta", price: 279.99, stock: 14, image: "https://images.unsplash.com/photo-1611016507602-17ba1f09b4dc?w=300&h=300&fit=crop", nameEs: "Silla Compacta" },

    // MESAS
    { id: 49, category: "Mesas", name: "Mesa Gaming Deportiva", price: 349.99, stock: 5, image: "https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=300&h=300&fit=crop", nameEs: "Mesa Gaming Deportiva" },
    { id: 50, category: "Mesas", name: "Mesa Gaming L-Shape", price: 499.99, stock: 4, image: "https://images.unsplash.com/photo-1605376612ae02b5e41640a13fb822f5411b592d26?w=300&h=300&fit=crop", nameEs: "Mesa Gaming L-Shape" },
    { id: 51, category: "Mesas", name: "Mesa Recta Gamer", price: 279.99, stock: 7, image: "https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=300&h=300&fit=crop", nameEs: "Mesa Recta Gamer" },
    { id: 52, category: "Mesas", name: "Mesa Regulable Altura", price: 599.99, stock: 3, image: "https://images.unsplash.com/photo-1605376612ae02b5e41640a13fb822f5411b592d26?w=300&h=300&fit=crop", nameEs: "Mesa Regulable Altura" },
    { id: 53, category: "Mesas", name: "Mesa Compacta Escritorio", price: 199.99, stock: 10, image: "https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=300&h=300&fit=crop", nameEs: "Mesa Compacta Escritorio" },
    { id: 54, category: "Mesas", name: "Mesa Carbón", price: 329.99, stock: 6, image: "https://images.unsplash.com/photo-1605376612ae02b5e41640a13fb822f5411b592d26?w=300&h=300&fit=crop", nameEs: "Mesa Carbón" },
    { id: 55, category: "Mesas", name: "Mesa Movible", price: 239.99, stock: 8, image: "https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=300&h=300&fit=crop", nameEs: "Mesa Movible" },
    { id: 56, category: "Mesas", name: "Mesa Espacio Maxi", price: 429.99, stock: 5, image: "https://images.unsplash.com/photo-1605376612ae02b5e41640a13fb822f5411b592d26?w=300&h=300&fit=crop", nameEs: "Mesa Espacio Maxi" },

    // CASCOS PC
    { id: 57, category: "Cascos PC", name: "Torre Gaming RGB", price: 799.99, stock: 6, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Torre Gaming RGB" },
    { id: 58, category: "Cascos PC", name: "Torre Gamer Premium", price: 1299.99, stock: 3, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Torre Gamer Premium" },
    { id: 59, category: "Cascos PC", name: "Torre Compacta", price: 599.99, stock: 8, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Torre Compacta" },
    { id: 60, category: "Cascos PC", name: "Torre Medio Vidrio", price: 699.99, stock: 5, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Torre Medio Vidrio" },
    { id: 61, category: "Cascos PC", name: "Torre Refrigeración Avanzada", price: 899.99, stock: 4, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Torre Refrigeración Avanzada" },
    { id: 62, category: "Cascos PC", name: "Torre Mini ITX", price: 449.99, stock: 10, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Torre Mini ITX" },
    { id: 63, category: "Cascos PC", name: "Torre Full Templo", price: 949.99, stock: 3, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Torre Full Templo" },
    { id: 64, category: "Cascos PC", name: "Torre Estándar", price: 549.99, stock: 9, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Torre Estándar" },

    // TARJETAS GRÁFICAS
    { id: 65, category: "Tarjetas Gráficas", name: "RTX 4090", price: 1999.99, stock: 2, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "RTX 4090" },
    { id: 66, category: "Tarjetas Gráficas", name: "RTX 4080", price: 1199.99, stock: 4, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "RTX 4080" },
    { id: 67, category: "Tarjetas Gráficas", name: "RTX 4070", price: 799.99, stock: 7, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "RTX 4070" },
    { id: 68, category: "Tarjetas Gráficas", name: "RTX 4060", price: 299.99, stock: 15, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "RTX 4060" },
    { id: 69, category: "Tarjetas Gráficas", name: "RX 7900 XT", price: 899.99, stock: 5, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "RX 7900 XT" },
    { id: 70, category: "Tarjetas Gráficas", name: "RX 7900 GRE", price: 699.99, stock: 8, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "RX 7900 GRE" },
    { id: 71, category: "Tarjetas Gráficas", name: "RTX 4070 Super", price: 649.99, stock: 6, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "RTX 4070 Super" },
    { id: 72, category: "Tarjetas Gráficas", name: "RTX 4060 Ti", price: 499.99, stock: 10, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "RTX 4060 Ti" },

    // PROCESADORES
    { id: 73, category: "Procesadores", name: "Intel i9-13900K", price: 589.99, stock: 5, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Intel i9-13900K" },
    { id: 74, category: "Procesadores", name: "Ryzen 9 7950X", price: 549.99, stock: 6, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Ryzen 9 7950X" },
    { id: 75, category: "Procesadores", name: "Intel i7-13700K", price: 419.99, stock: 8, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Intel i7-13700K" },
    { id: 76, category: "Procesadores", name: "Ryzen 7 7700X", price: 399.99, stock: 10, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Ryzen 7 7700X" },
    { id: 77, category: "Procesadores", name: "Intel i5-13600K", price: 319.99, stock: 12, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Intel i5-13600K" },
    { id: 78, category: "Procesadores", name: "Ryzen 5 7600X", price: 299.99, stock: 14, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Ryzen 5 7600X" },
    { id: 79, category: "Procesadores", name: "Intel i9-13900", price: 529.99, stock: 4, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Intel i9-13900" },
    { id: 80, category: "Procesadores", name: "Ryzen 9 5950X", price: 449.99, stock: 7, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Ryzen 9 5950X" },

    // MEMORIAS RAM
    { id: 81, category: "Memoria RAM", name: "DDR5 32GB 6000MHz", price: 199.99, stock: 16, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "DDR5 32GB 6000MHz" },
    { id: 82, category: "Memoria RAM", name: "DDR5 16GB 5200MHz", price: 119.99, stock: 22, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "DDR5 16GB 5200MHz" },
    { id: 83, category: "Memoria RAM", name: "DDR4 16GB 3600MHz", price: 79.99, stock: 28, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "DDR4 16GB 3600MHz" },
    { id: 84, category: "Memoria RAM", name: "DDR5 64GB 6000MHz", price: 399.99, stock: 6, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "DDR5 64GB 6000MHz" },
    { id: 85, category: "Memoria RAM", name: "DDR4 32GB 3600MHz", price: 159.99, stock: 12, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "DDR4 32GB 3600MHz" },
    { id: 86, category: "Memoria RAM", name: "DDR5 32GB RGB", price: 229.99, stock: 10, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "DDR5 32GB RGB" },
    { id: 87, category: "Memoria RAM", name: "DDR4 8GB 2400MHz", price: 49.99, stock: 35, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "DDR4 8GB 2400MHz" },
    { id: 88, category: "Memoria RAM", name: "DDR5 16GB 7200MHz", price: 149.99, stock: 14, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "DDR5 16GB 7200MHz" },

    // SSD
    { id: 89, category: "SSD", name: "SSD 2TB NVMe", price: 149.99, stock: 18, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "SSD 2TB NVMe" },
    { id: 90, category: "SSD", name: "SSD 1TB M.2 NVMe", price: 89.99, stock: 25, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "SSD 1TB M.2 NVMe" },
    { id: 91, category: "SSD", name: "SSD 4TB NVMe Gen4", price: 299.99, stock: 8, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "SSD 4TB NVMe Gen4" },
    { id: 92, category: "SSD", name: "SSD 500GB Rápido", price: 59.99, stock: 30, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "SSD 500GB Rápido" },
    { id: 93, category: "SSD", name: "SSD Gaming 2TB", price: 139.99, stock: 20, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "SSD Gaming 2TB" },
    { id: 94, category: "SSD", name: "SSD 8TB Almacenamiento", price: 599.99, stock: 3, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "SSD 8TB Almacenamiento" },
    { id: 95, category: "SSD", name: "SSD PCIe Gen5 1TB", price: 179.99, stock: 12, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "SSD PCIe Gen5 1TB" },
    { id: 96, category: "SSD", name: "SSD SATA 1TB", price: 79.99, stock: 22, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "SSD SATA 1TB" },

    // FUENTES DE PODER
    { id: 97, category: "Fuentes", name: "Fuente 1000W Gold", price: 179.99, stock: 10, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Fuente 1000W Gold" },
    { id: 98, category: "Fuentes", name: "Fuente 850W Platinum", price: 159.99, stock: 14, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Fuente 850W Platinum" },
    { id: 99, category: "Fuentes", name: "Fuente 750W Gold", price: 139.99, stock: 18, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Fuente 750W Gold" },
    { id: 100, category: "Fuentes", name: "Fuente 650W Semi Modular", price: 99.99, stock: 25, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Fuente 650W Semi Modular" },
    { id: 101, category: "Fuentes", name: "Fuente 1200W Titanium", price: 249.99, stock: 6, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Fuente 1200W Titanium" },
    { id: 102, category: "Fuentes", name: "Fuente 600W Bronze", price: 79.99, stock: 32, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Fuente 600W Bronze" },
    { id: 103, category: "Fuentes", name: "Fuente 550W Modular", price: 89.99, stock: 28, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Fuente 550W Modular" },
    { id: 104, category: "Fuentes", name: "Fuente 900W Gold", price: 169.99, stock: 12, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Fuente 900W Gold" },

    // REFRIGERACIÓN
    { id: 105, category: "Refrigeración", name: "Cooler AIO 360mm", price: 129.99, stock: 16, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Cooler AIO 360mm" },
    { id: 106, category: "Refrigeración", name: "Cooler AIO 280mm", price: 99.99, stock: 20, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Cooler AIO 280mm" },
    { id: 107, category: "Refrigeración", name: "Cooler Aire Premium", price: 59.99, stock: 28, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Cooler Aire Premium" },
    { id: 108, category: "Refrigeración", name: "Cooler AIO 480mm", price: 149.99, stock: 10, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Cooler AIO 480mm" },
    { id: 109, category: "Refrigeración", name: "Cooler Twin Tower", price: 79.99, stock: 22, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Cooler Twin Tower" },
    { id: 110, category: "Refrigeración", name: "Cooler RGB Aire", price: 69.99, stock: 25, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Cooler RGB Aire" },
    { id: 111, category: "Refrigeración", name: "Cooler AIO 120mm", price: 79.99, stock: 18, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Cooler AIO 120mm" },
    { id: 112, category: "Refrigeración", name: "Cooler Professional", price: 139.99, stock: 12, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Cooler Professional" },

    // MOTHERBOARDS
    { id: 113, category: "Motherboards", name: "MB Z790 Premium", price: 299.99, stock: 8, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "MB Z790 Premium" },
    { id: 114, category: "Motherboards", name: "MB X870 Gaming", price: 289.99, stock: 6, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "MB X870 Gaming" },
    { id: 115, category: "Motherboards", name: "MB Z790 Estándar", price: 199.99, stock: 12, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "MB Z790 Estándar" },
    { id: 116, category: "Motherboards", name: "MB B850 Estándar", price: 179.99, stock: 14, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "MB B850 Estándar" },
    { id: 117, category: "Motherboards", name: "MB Z790 RGB", price: 349.99, stock: 5, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "MB Z790 RGB" },
    { id: 118, category: "Motherboards", name: "MB X870 Premium", price: 359.99, stock: 4, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "MB X870 Premium" },
    { id: 119, category: "Motherboards", name: "MB B850 Gaming", price: 219.99, stock: 10, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "MB B850 Gaming" },
    { id: 120, category: "Motherboards", name: "MB H810 Económica", price: 149.99, stock: 18, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "MB H810 Económica" },

    // CONTROLES
    { id: 121, category: "Controles", name: "Mando Xbox Series X", price: 69.99, stock: 20, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Mando Xbox Series X" },
    { id: 122, category: "Controles", name: "Control PS5 DualSense", price: 74.99, stock: 18, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Control PS5 DualSense" },
    { id: 123, category: "Controles", name: "Volante Gaming", price: 299.99, stock: 5, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Volante Gaming" },
    { id: 124, category: "Controles", name: "Joystick Arcade", price: 149.99, stock: 8, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Joystick Arcade" },
    { id: 125, category: "Controles", name: "Control Pro Nintendo", price: 59.99, stock: 25, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Control Pro Nintendo" },
    { id: 126, category: "Controles", name: "Mando Inalámbrico", price: 49.99, stock: 28, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Mando Inalámbrico" },
    { id: 127, category: "Controles", name: "Control Adaptable", price: 199.99, stock: 10, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Control Adaptable" },
    { id: 128, category: "Controles", name: "Pedales Simracing", price: 249.99, stock: 6, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Pedales Simracing" },

    // CABLES Y ACCESORIOS
    { id: 129, category: "Accesorios", name: "Cable HDMI 2.1", price: 19.99, stock: 50, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Cable HDMI 2.1" },
    { id: 130, category: "Accesorios", name: "Cable DisplayPort", price: 24.99, stock: 45, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Cable DisplayPort" },
    { id: 131, category: "Accesorios", name: "Soporte Móvil", price: 29.99, stock: 40, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Soporte Móvil" },
    { id: 132, category: "Accesorios", name: "Hub USB 7 Puertos", price: 49.99, stock: 30, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Hub USB 7 Puertos" },
    { id: 133, category: "Accesorios", name: "Organizador Cables", price: 14.99, stock: 60, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Organizador Cables" },
    { id: 134, category: "Accesorios", name: "Protector Voltaje", price: 99.99, stock: 15, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Protector Voltaje" },
    { id: 135, category: "Accesorios", name: "Regleta RGB", price: 79.99, stock: 20, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Regleta RGB" },
    { id: 136, category: "Accesorios", name: "Soporte Auriculares", price: 34.99, stock: 35, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Soporte Auriculares" },

    // REPOSABRAZO
    { id: 137, category: "Reposabrazo", name: "Reposabrazo Ajustable", price: 89.99, stock: 18, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Reposabrazo Ajustable" },
    { id: 138, category: "Reposabrazo", name: "Reposabrazo Magnético", price: 69.99, stock: 22, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Reposabrazo Magnético" },
    { id: 139, category: "Reposabrazo", name: "Reposabrazo Estándar", price: 49.99, stock: 28, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Reposabrazo Estándar" },
    { id: 140, category: "Reposabrazo", name: "Reposabrazo Premium", price: 129.99, stock: 12, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Reposabrazo Premium" },

    // ILUMINACIÓN
    { id: 141, category: "Iluminación", name: "Iluminación LED Strip 5M", price: 39.99, stock: 35, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Iluminación LED Strip 5M" },
    { id: 142, category: "Iluminación", name: "Iluminación Neon RGB", price: 59.99, stock: 25, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Iluminación Neon RGB" },
    { id: 143, category: "Iluminación", name: "Panel RGB Biaco Calido", price: 79.99, stock: 18, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Panel RGB Blanco Cálido" },
    { id: 144, category: "Iluminación", name: "Iluminación Smart", price: 99.99, stock: 12, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Iluminación Smart" },
    { id: 145, category: "Iluminación", name: "Lámpara Escritorio LED", price: 49.99, stock: 30, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Lámpara Escritorio LED" },
    { id: 146, category: "Iluminación", name: "Ventilador RGB", price: 34.99, stock: 40, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Ventilador RGB" },
    { id: 147, category: "Iluminación", name: "Set Luces Ambientales", price: 69.99, stock: 22, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Set Luces Ambientales" },
    { id: 148, category: "Iluminación", name: "Controlador RGB", price: 44.99, stock: 28, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Controlador RGB" },

    // SOPORTES
    { id: 149, category: "Soportes", name: "Soporte Monitor Dual", price: 79.99, stock: 16, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Soporte Monitor Dual" },
    { id: 150, category: "Soportes", name: "Brazo Articulado Monitor", price: 99.99, stock: 14, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Brazo Articulado Monitor" },
    { id: 151, category: "Soportes", name: "Soporte Pared Monitor", price: 49.99, stock: 25, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Soporte Pared Monitor" },
    { id: 152, category: "Soportes", name: "Soporte Torre PC", price: 39.99, stock: 30, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Soporte Torre PC" },
    { id: 153, category: "Soportes", name: "Soporte Escritorio", price: 29.99, stock: 40, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Soporte Escritorio" },
    { id: 154, category: "Soportes", name: "Brazos Múltiples Monitor", price: 159.99, stock: 8, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Brazos Múltiples Monitor" },
    { id: 155, category: "Soportes", name: "Soporte Monitor Ajustable", price: 69.99, stock: 18, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Soporte Monitor Ajustable" },
    { id: 156, category: "Soportes", name: "Soporte Cable Escritorio", price: 19.99, stock: 50, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Soporte Cable Escritorio" },

    // CONSOLAS
    { id: 157, category: "Consolas", name: "PlayStation 5", price: 499.99, stock: 3, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "PlayStation 5" },
    { id: 158, category: "Consolas", name: "Xbox Series X", price: 499.99, stock: 4, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Xbox Series X" },
    { id: 159, category: "Consolas", name: "Nintendo Switch Pro", price: 349.99, stock: 8, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Nintendo Switch Pro" },
    { id: 160, category: "Consolas", name: "Steam Deck OLED", price: 549.99, stock: 5, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Steam Deck OLED" },
    { id: 161, category: "Consolas", name: "Nintendo Switch Lite", price: 199.99, stock: 12, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Nintendo Switch Lite" },
    { id: 162, category: "Consolas", name: "Xbox Series S", price: 299.99, stock: 6, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Xbox Series S" },

    // JUEGOS
    { id: 163, category: "Juegos", name: "Baldur's Gate 3", price: 59.99, stock: 10, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Baldur's Gate 3" },
    { id: 164, category: "Juegos", name: "Cyberpunk 2077", price: 49.99, stock: 12, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Cyberpunk 2077" },
    { id: 165, category: "Juegos", name: "Fortnite", price: 0.00, stock: 9999, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Fortnite" },
    { id: 166, category: "Juegos", name: "Call of Duty", price: 69.99, stock: 8, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Call of Duty" },
    { id: 167, category: "Juegos", name: "Elden Ring", price: 59.99, stock: 11, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Elden Ring" },
    { id: 168, category: "Juegos", name: "Star Wars Outlaws", price: 69.99, stock: 7, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Star Wars Outlaws" },
    { id: 169, category: "Juegos", name: "The Last of Us", price: 59.99, stock: 9, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "The Last of Us" },
    { id: 170, category: "Juegos", name: "Starfield", price: 59.99, stock: 10, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Starfield" },

    // ACCESORIOS CONSOLA
    { id: 171, category: "Acc. Consola", name: "Cable HDMI Consola", price: 15.99, stock: 40, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Cable HDMI Consola" },
    { id: 172, category: "Acc. Consola", name: "Cargador Rápido PS5", price: 79.99, stock: 20, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Cargador Rápido PS5" },
    { id: 173, category: "Acc. Consola", name: "Soporte Consola", price: 39.99, stock: 30, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Soporte Consola" },
    { id: 174, category: "Acc. Consola", name: "Funda Consola", price: 29.99, stock: 35, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Funda Consola" },
    { id: 175, category: "Acc. Consola", name: "Hub USB Consola", price: 49.99, stock: 25, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Hub USB Consola" },
    { id: 176, category: "Acc. Consola", name: "Protector Pantalla", price: 19.99, stock: 45, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Protector Pantalla" },
    { id: 177, category: "Acc. Consola", name: "Grip Mando", price: 14.99, stock: 50, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Grip Mando" },
    { id: 178, category: "Acc. Consola", name: "Almacenamiento SSD", price: 99.99, stock: 15, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Almacenamiento SSD" },

    // STREAMING
    { id: 179, category: "Streaming", name: "Micrófono USB Pro", price: 139.99, stock: 14, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Micrófono USB Pro" },
    { id: 180, category: "Streaming", name: "Cámara Webcam 1080p", price: 89.99, stock: 18, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Cámara Webcam 1080p" },
    { id: 181, category: "Streaming", name: "Capturadora HDMI", price: 179.99, stock: 8, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Capturadora HDMI" },
    { id: 182, category: "Streaming", name: "Pantalla Verde Plegable", price: 69.99, stock: 12, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Pantalla Verde Plegable" },
    { id: 183, category: "Streaming", name: "Micrófono Condenser Studio", price: 199.99, stock: 10, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Micrófono Condenser Studio" },
    { id: 184, category: "Streaming", name: "Pop Filter Micrófono", price: 24.99, stock: 40, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Pop Filter Micrófono" },
    { id: 185, category: "Streaming", name: "Brazo Micrófono Articulado", price: 49.99, stock: 25, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Brazo Micrófono Articulado" },
    { id: 186, category: "Streaming", name: "Soporte Cámara", price: 39.99, stock: 30, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Soporte Cámara" },

    // ENERGÍA
    { id: 187, category: "Energía", name: "UPS 1000VA", price: 149.99, stock: 10, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "UPS 1000VA" },
    { id: 188, category: "Energía", name: "Batería Externa 20000mAh", price: 39.99, stock: 35, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Batería Externa 20000mAh" },
    { id: 189, category: "Energía", name: "Cargador Múltiple USB", price: 44.99, stock: 30, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Cargador Múltiple USB" },
    { id: 190, category: "Energía", name: "Estación Carga Inalámbrica", price: 59.99, stock: 20, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Estación Carga Inalámbrica" },
    { id: 191, category: "Energía", name: "Cable USB-C Rápido", price: 19.99, stock: 50, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Cable USB-C Rápido" },
    { id: 192, category: "Energía", name: "Cargador Laptop 100W", price: 79.99, stock: 15, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Cargador Laptop 100W" },
    { id: 193, category: "Energía", name: "Regleta Inteligente WiFi", price: 69.99, stock: 18, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Regleta Inteligente WiFi" },
    { id: 194, category: "Energía", name: "Adaptador Viaje Universal", price: 29.99, stock: 40, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Adaptador Viaje Universal" },

    // LIMPIEZA Y MANTENIMIENTO
    { id: 195, category: "Mantenimiento", name: "Kit Limpieza PC", price: 24.99, stock: 50, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Kit Limpieza PC" },
    { id: 196, category: "Mantenimiento", name: "Pasta Térmica Premium", price: 14.99, stock: 40, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Pasta Térmica Premium" },
    { id: 197, category: "Mantenimiento", name: "Limpiador Pantalla", price: 12.99, stock: 45, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Limpiador Pantalla" },
    { id: 198, category: "Mantenimiento", name: "Aire Comprimido", price: 9.99, stock: 60, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Aire Comprimido" },
    { id: 199, category: "Mantenimiento", name: "Destornillador Precisión", price: 19.99, stock: 35, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Destornillador Precisión" },
    { id: 200, category: "Mantenimiento", name: "Cepillo Limpieza Componentes", price: 8.99, stock: 55, image: "https://images.unsplash.com/photo-1597872512060-4c0a7d6fb500?w=300&h=300&fit=crop", nameEs: "Cepillo Limpieza Componentes" }
];

// Categorías disponibles
const categories = [
    "Monitores", "Teclados", "Ratones", "Auriculares", "Alfombrillas",
    "Sillas", "Mesas", "Cascos PC", "Tarjetas Gráficas", "Procesadores",
    "Memoria RAM", "SSD", "Fuentes", "Refrigeración", "Motherboards",
    "Controles", "Accesorios", "Reposabrazo", "Iluminación", "Soportes",
    "Consolas", "Juegos", "Acc. Consola", "Streaming", "Energía", "Mantenimiento"
];

// Traducción de categorías
const categoryTranslations = {
    "Monitores": "Monitors",
    "Teclados": "Keyboards",
    "Ratones": "Mice",
    "Auriculares": "Headsets",
    "Alfombrillas": "Mousepads",
    "Sillas": "Chairs",
    "Mesas": "Desks",
    "Cascos PC": "PC Cases",
    "Tarjetas Gráficas": "Graphics Cards",
    "Procesadores": "Processors",
    "Memoria RAM": "RAM Memory",
    "SSD": "SSD Storage",
    "Fuentes": "Power Supplies",
    "Refrigeración": "Cooling",
    "Motherboards": "Motherboards",
    "Controles": "Controllers",
    "Accesorios": "Accessories",
    "Reposabrazo": "Armrests",
    "Iluminación": "Lighting",
    "Soportes": "Stands",
    "Consolas": "Consoles",
    "Juegos": "Games",
    "Acc. Consola": "Console Accessories",
    "Streaming": "Streaming",
    "Energía": "Power",
    "Mantenimiento": "Maintenance"
};

// SISTEMA DE CUPONES - COUPONS SYSTEM
const couponsData = [
    {
        code: "GAMING2024",
        discount: 15,
        type: "percentage",
        description: "15% de descuento en toda tienda",
        descriptionEn: "15% off on entire store",
        minPurchase: 50,
        maxUses: 100,
        usesRemaining: 85,
        isActive: true,
        expiresAt: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000)
    },
    {
        code: "WELCOME10",
        discount: 10,
        type: "percentage",
        description: "10% para nuevos usuarios",
        descriptionEn: "10% for new users",
        minPurchase: 30,
        maxUses: 500,
        usesRemaining: 489,
        isActive: true,
        expiresAt: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000)
    },
    {
        code: "GAMER50",
        discount: 50,
        type: "fixed",
        description: "$50 de descuento en compras mayores a $300",
        descriptionEn: "$50 off on purchases over $300",
        minPurchase: 300,
        maxUses: 50,
        usesRemaining: 42,
        isActive: true,
        expiresAt: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000)
    },
    {
        code: "MEGA25",
        discount: 25,
        type: "percentage",
        description: "25% en componentes de PC",
        descriptionEn: "25% on PC components",
        minPurchase: 150,
        maxUses: 75,
        usesRemaining: 62,
        isActive: true,
        expiresAt: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000)
    },
    {
        code: "VERANO30",
        discount: 30,
        type: "percentage",
        description: "30% en monitores y periféricos",
        descriptionEn: "30% on monitors and peripherals",
        minPurchase: 100,
        maxUses: 200,
        usesRemaining: 178,
        isActive: true,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
    },
    {
        code: "TECH100",
        discount: 100,
        type: "fixed",
        description: "$100 en compras mayores a $1000",
        descriptionEn: "$100 off on purchases over $1000",
        minPurchase: 1000,
        maxUses: 30,
        usesRemaining: 28,
        isActive: true,
        expiresAt: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000)
    },
    {
        code: "SILLAS20",
        discount: 20,
        type: "percentage",
        description: "20% en sillas gaming",
        descriptionEn: "20% on gaming chairs",
        minPurchase: 200,
        maxUses: 100,
        usesRemaining: 87,
        isActive: true,
        expiresAt: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000)
    },
    {
        code: "VIP15",
        discount: 15,
        type: "percentage",
        description: "15% para miembros VIP",
        descriptionEn: "15% for VIP members",
        minPurchase: 0,
        maxUses: 9999,
        usesRemaining: 9999,
        isActive: true,
        expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
    }
];

// MÉTODOS DE PAGO - PAYMENT METHODS
const paymentMethods = [
    {
        id: "credit-card",
        name: "Tarjeta de Crédito",
        nameEn: "Credit Card",
        icon: "💳",
        description: "Visa, Mastercard, American Express",
        descriptionEn: "Visa, Mastercard, American Express",
        processingTime: "Inmediato",
        processingTimeEn: "Instant",
        fees: 0
    },
    {
        id: "debit-card",
        name: "Tarjeta de Débito",
        nameEn: "Debit Card",
        icon: "🏦",
        description: "Tarjetas de débito internacionales",
        descriptionEn: "International debit cards",
        processingTime: "1-2 días",
        processingTimeEn: "1-2 days",
        fees: 0
    },
    {
        id: "paypal",
        name: "PayPal",
        nameEn: "PayPal",
        icon: "🔵",
        description: "Transferencia segura vía PayPal",
        descriptionEn: "Secure transfer via PayPal",
        processingTime: "1-3 días",
        processingTimeEn: "1-3 days",
        fees: 2.9
    },
    {
        id: "bank-transfer",
        name: "Transferencia Bancaria",
        nameEn: "Bank Transfer",
        icon: "🏧",
        description: "Transferencia directa a nuestra cuenta",
        descriptionEn: "Direct transfer to our account",
        processingTime: "2-5 días",
        processingTimeEn: "2-5 days",
        fees: 0
    },
    {
        id: "crypto",
        name: "Criptomonedas",
        nameEn: "Cryptocurrency",
        icon: "₿",
        description: "Bitcoin, Ethereum, USDT",
        descriptionEn: "Bitcoin, Ethereum, USDT",
        processingTime: "Inmediato",
        processingTimeEn: "Instant",
        fees: 0
    },
    {
        id: "installments",
        name: "Cuotas Sin Interés",
        nameEn: "Installments",
        icon: "📅",
        description: "Hasta 12 cuotas sin interés",
        descriptionEn: "Up to 12 interest-free installments",
        processingTime: "Inmediato",
        processingTimeEn: "Instant",
        fees: 0
    },
    {
        id: "wallet",
        name: "Billetera Digital",
        nameEn: "Digital Wallet",
        icon: "📱",
        description: "Google Pay, Apple Pay, Samsung Pay",
        descriptionEn: "Google Pay, Apple Pay, Samsung Pay",
        processingTime: "Inmediato",
        processingTimeEn: "Instant",
        fees: 0
    }
];
