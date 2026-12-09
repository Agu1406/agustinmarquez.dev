package ev3.ut9_programacionfuncional.pf.u03optional.teoria;

import java.util.Optional;

/**
 * Teoria: clase Optional (PDF diapos 15).
 *
 * Que es Optional: un contenedor que puede llevar un valor o estar vacio. Representa de
 * forma explicita "puede que no haya dato" sin usar null en las APIs publicas.
 *
 * Por que se usa: null es la causa numero uno de NullPointerException. Optional obliga a
 * tratar el caso ausente con orElse, map, flatMap, ifPresentOrElse y similares.
 *
 * Ventajas frente a devolver null:
 * - El tipo de retorno documenta que el valor puede faltar.
 * - Encadenas transformaciones sin if (null) anidados.
 * - Hay menos olvidos de comprobar null antes de usar un resultado.
 *
 * Metodos clave: {@code of} (no admite null), {@code empty}, {@code ofNullable},
 * {@code isPresent}, {@code orElse}, {@code map} y {@code flatMap}.
 *
 * Limitaciones: no uses Optional en campos de entidad JPA ni en parametros obligatorios;
 * esta pensado sobre todo para retornos. Evita {@code get()} sin comprobar.
 *
 * Ejemplo: Optional con valor, vacio, map y una busqueda de email simulada.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_Optional {

    public static void main(String[] args) {
        Optional<String> conValor;
        Optional<String> vacio;
        Optional<Integer> longitud;
        Optional<String> email;

        conValor = Optional.of("hello");
        vacio = Optional.empty();

        System.out.println("isPresent: " + conValor.isPresent());
        if (conValor.isPresent()) {
            System.out.println("get: " + conValor.get());
        }

        System.out.println("orElse en vacio: " + vacio.orElse("Default value"));

        longitud = conValor.map(String::length);
        System.out.println("map length: " + longitud.orElse(-1));

        email = buscarEmail("ana");
        System.out.println("email ana: " + email.orElse("sin email"));
        System.out.println("email desconocido: " + buscarEmail("zzz").orElse("sin email"));
    }

    private static Optional<String> buscarEmail(String usuario) {
        if ("ana".equals(usuario)) {
            return Optional.of("ana@mail.com");
        }
        return Optional.empty();
    }
}
