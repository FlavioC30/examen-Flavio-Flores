# A. Parte Teórica (Respuestas del Examen)

**Puntaje total: 10 puntos**

### 1. ¿Cuál es la diferencia entre arquitectura monolítica y arquitectura por capas?
La arquitectura monolítica estructura todos los componentes del software (interfaz, lógica de negocio y acceso a datos) en una única base de código y proceso unificado; si una parte falla o debe escalarse, se debe escalar/desplegar toda la aplicación entera. En cambio, la arquitectura por capas divide el sistema en niveles distintos (ej. presentación, servicios, repositorio) donde cada capa tiene una responsabilidad concreta e interactúa únicamente con su nivel adyacente, promoviendo alta cohesión, bajo acoplamiento y permitiendo escalar o modificar una capa sin afectar dramáticamente al resto del sistema.

### 2. ¿Por qué la refactorización no debe cambiar la funcionalidad del software?
La refactorización es estrictamente el proceso de limpieza y reestructuración del código fuente interno para mejorar métricas de calidad como mantenibilidad, legibilidad y reducción de complejidad estructural o código duplicado, pero sin alterar el comportamiento externo. Si al refactorizar se introducen nuevas funcionalidades o se cambian comportamientos existentes, se vulnera el concepto y pasa a considerarse como un desarrollo de nuevas funcionalidades ("features") o parches convencionales, rompiendo los contratos de consumo actuales y arriesgando la inyección imprevisible de errores formales. Su propósito es que la máquina haga lo mismo, pero el humano lo entienda y mantenga mejor.

### 3. ¿Cuál es la importancia de las pruebas automatizadas en un proyecto de software?
Las pruebas automatizadas garantizan que una aplicación funciona como se espera, validando sus funciones ante el refactorizaje o la inserción de nuevos módulos. Previenen regresiones de software de forma rápida y exhaustiva a lo largo de ciclos CI/CD continuos sin la necesidad manual de un factor humano repetitivo. En resumen proveen la "tranquilidad técnica" de que el producto se despliega con alta calidad bajo un marco confiable, siendo indispensables en arquitecturas robustas y para la protección de las reglas de negocio de una organización.
