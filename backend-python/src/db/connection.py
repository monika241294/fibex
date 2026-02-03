import psycopg2
from psycopg2.extras import RealDictCursor
from ..config import DATABASE_URL


class Database:
    def __init__(self):
        self._conn = None

    def _get_connection(self):
        if self._conn is None or self._conn.closed:
            self._conn = psycopg2.connect(DATABASE_URL, cursor_factory=RealDictCursor)
        return self._conn

    def query(self, sql: str, params: tuple = None) -> list:
        conn = self._get_connection()
        try:
            with conn.cursor() as cur:
                cur.execute(sql, params)
                return cur.fetchall()
        except Exception as e:
            conn.rollback()
            raise e

    def execute(self, sql: str, params: tuple = None) -> dict | None:
        conn = self._get_connection()
        try:
            with conn.cursor() as cur:
                cur.execute(sql, params)
                conn.commit()
                try:
                    return cur.fetchone()
                except:
                    return None
        except Exception as e:
            conn.rollback()
            raise e

    def test_connection(self) -> bool:
        try:
            conn = self._get_connection()
            with conn.cursor() as cur:
                cur.execute("SELECT 1")
            return True
        except:
            return False

    def close(self):
        if self._conn:
            self._conn.close()


def get_db_pool():
    return Database()
