package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Guarda un int en un Integer (autoboxing) y vuelve a sacarlo a un int (unboxing).
 * Haz lo mismo con un double y un Double y muestra una suma que mezcle el Integer con un int.
 *
 * SOLUCIÓN: Java convierte solos entre primitivo y envolvente. Al sumar un Integer con un int,
 * el Integer se desempaqueta y el resultado es un int.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E34_AutoboxingUnboxing_Resuelto {
    public static void main(String[] args) {
        int primitivo = 10;
        Integer caja;
        int sacado;
        double precioPrimitivo = 9.5;
        Double precioCaja;
        double precioSacado;

        caja = primitivo;
        sacado = caja;
        precioCaja = precioPrimitivo;
        precioSacado = precioCaja;
        System.out.println("Integer: " + caja + ", int: " + sacado);
        System.out.println("Double: " + precioCaja + ", double: " + precioSacado);
        System.out.println("Suma Integer + int: " + (caja + 5));
    }
}
