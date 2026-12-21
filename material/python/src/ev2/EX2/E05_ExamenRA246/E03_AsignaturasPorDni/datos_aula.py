"""Datos de aula para el ejercicio de asignaturas por DNI."""

DATOS = (
    {
        "R01": ("Redes", 1, 6, {"12345678Z", "87654321X"}, {"EXR1"}),
        "B02": ("Bases de datos", 2, 4, {"12345678Z"}, {"EXB1"}),
        "P03": ("Programacion", 1, 6, {"22222222J"}, {"EXP1"}),
    },
    {
        "12345678Z": ("Marta Gil", {"R01", "B02"}, {"EXR1", "EXB1"}),
        "87654321X": ("Iker Soto", {"R01"}, {"EXR1"}),
        "11111111H": ("Nora Paz", set(), set()),
        "22222222J": ("Leo Marin", {"P03"}, {"EXP1"}),
    },
    {
        "EXR1": ("Parcial de redes", "R01", "12/11/2026", {"12345678Z": 7.0}),
    },
)
