"""Del préstamo al archivo. SQLite temporal, sin dependencias ni datos personales."""
import sqlite3
from contextlib import closing
from pathlib import Path
from tempfile import TemporaryDirectory


def explorar():
    with TemporaryDirectory() as folder:
        path = Path(folder)/"biblioteca.db"
        with closing(sqlite3.connect(path)) as db:
            db.execute("CREATE TABLE pago(ejemplar INTEGER PRIMARY KEY, lector TEXT, multa INTEGER)")
            rows = [(1, "Ana", 0), (2, "Ana", None), (3, "Luis", 1)]
            rows.extend((i, "Otro", 0) for i in range(4, 10004))
            db.executemany("INSERT INTO pago VALUES (?, ?, ?)", rows)
            query = "SELECT ejemplar FROM pago WHERE lector = ? ORDER BY ejemplar"
            print("SQLite", sqlite3.sqlite_version)
            for indexed in (False, True):
                if indexed:
                    db.execute("CREATE INDEX por_lector ON pago(lector)")
                db.commit()
                print("Con índice" if indexed else "Sin índice")
                print("Plan", list(db.execute("EXPLAIN QUERY PLAN "+query, ("Ana",))))
                print("Instrucciones", [r[1] for r in db.execute("EXPLAIN "+query, ("Ana",))])
                result = list(db.execute(query, ("Ana",)))
                print("Ejemplares", result, "· páginas", db.execute("PRAGMA page_count").fetchone()[0])
                assert result == [(1,), (2,)]
            known = list(db.execute("SELECT ejemplar FROM pago WHERE lector='Ana' AND multa=0"))
            unknown = list(db.execute("SELECT ejemplar FROM pago WHERE multa IS NULL"))
            assert known == [(1,)] and unknown == [(2,)]
            print("Sin multa conocida de Ana", known, "· dato ausente", unknown)
            size = db.execute("PRAGMA page_size").fetchone()[0]
        with path.open("rb") as f:
            header = f.read(100)
        assert header[:16] == b"SQLite format 3\x00"
        encoded = int.from_bytes(header[16:18], "big")
        assert size == (65536 if encoded == 1 else encoded)
        print("Cabecera", header[:18].hex(" "), "· bytes por página", size)


if __name__ == "__main__":
    explorar()
