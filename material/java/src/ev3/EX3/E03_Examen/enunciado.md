[  ] Qué es un objeto: estado, comportamiento e identidad. Clase e instancia. 
[  ] Crear objetos: new, el constructor, varios constructores (sobrecarga), import, var. 
[  ] Usar objetos: el punto, métodos de instancia, métodos que consultan y métodos que modifican, atributos como p.x. 
[  ] String es inmutable: hay que guardar el resultado. Llamadas encadenadas. == frente a equals. 
[  ] Métodos de String: indexOf, lastIndexOf, contains, startsWith, endsWith, substring, strip, toLowerCase, replace, repeat, isEmpty, charAt, length(). 
[  ] StringBuilder: append, insert, setCharAt, deleteCharAt, reverse, toString. 
[  ] Miembros estáticos: Math.sqrt, Integer.parseInt, String.valueOf. Diferencia entre estático y de instancia y sus errores. Constantes static final. 
[  ] Leer la documentación de Oracle: Method Summary, Parameters, Returns, Throws. 
[  ] Random: nextInt(n), nextInt(a, b), nextDouble, la semilla, el dado 1 + nextInt(6). 
[  ] Probar código con números aleatorios: pasar el Random como parámetro, comprobar rangos, repetir muchas veces.

[  ] Valores y referencias: qué guarda cada tipo de variable. 
[  ] Pila y montón, y los marcos de cada método. 
[  ] Alias: dos variables que apuntan al mismo objeto. Tablas de memoria con letras (A, B). Los alias en el depurador. [  ] null y NullPointerException. Cómo evitarla y cómo encontrar su causa. 
[  ] Comparar objetos: identidad (==) e igualdad (equals). Qué compara equals en String, Point, StringBuilder y arrays. Objects.equals. 
[  ] Objetos como parámetros: el método recibe una copia de la referencia. Modificar el objeto frente a reasignar el parámetro. Devolver un objeto nuevo. 
[  ] Objetos inmutables. 
[  ] Arrays de objetos: elementos a null, crearlos uno a uno, copia superficial y copia profunda (Arrays.copyOf). 
[  ] Vida de un objeto: recolector de basura, fuga de memoria, OutOfMemoryError, close(). 
[  ] Probar métodos que reciben objetos.

[  ] Las partes de una clase: declaración, atributos, constructores y métodos. 
[  ] Atributos: cada objeto tiene los suyos, valores por defecto (0, false, null) y valor inicial en la declaración. 
[  ] Atributo frente a variable local: dónde se declara, cuánto dura y para qué sirve cada uno. 
[  ] Métodos de instancia, this, y por qué un método estático no puede usar atributos. 
[  ] Sobrecarga de métodos. 
[  ] Constructores: nombre de la clase y sin tipo de retorno, constructor por defecto, parámetros con el nombre del atributo (this.units = units), this(...) para llamar a otro constructor. 
[  ] toString. 
[  ] Varias clases en un proyecto de VS Code. La clase que tiene main. 
[  ] Probar una clase con métodos check.

[  ] Ocultar el estado: private. Modificadores de acceso: private, de paquete, protected y public. 
[  ] Getters y setters: convención de nombres (isX si es boolean), cuándo hacerlos y generarlos con el entorno. 
[  ] Invariantes: lo que siempre debe cumplir un objeto. 
[  ] Rechazar datos no válidos con throw new IllegalArgumentException(...) y @throws. Excepción o valor devuelto. try/catch. 
[  ] Clase con un array y su contador (Order): addLine (con el array lleno devuelve false), getLines con copia, copia superficial, buscar el más urgente (en empate, el primero). 
[  ] Miembros estáticos propios: atributos y métodos de clase, constantes static final, contador compartido. 
[  ] Atributos final y clases inmutables (final protege la referencia, no el contenido de un array). record. 
[  ] Probar una clase encapsulada.