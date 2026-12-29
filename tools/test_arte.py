"""Casos negativos y positivos del control independiente del arte."""
from pathlib import Path
from tempfile import TemporaryDirectory
import json, unittest
from arte import validar, comparar, control, CLAVES

class PruebaArte(unittest.TestCase):
    def setUp(self):
        self.ficha=dict(x=128,y=0,w=128,h=128,atlas=[256,128],rgba='b'*64)
        self.tabla={'motion#3': self.ficha}

    def test_hoja_grande_admitida(self):
        comparar(self.tabla,self.tabla)

    def test_recorte_fuera_y_exceso(self):
        for fallo in (dict(w=129,x=0),dict(h=129,atlas=[256,256]),dict(y=-1),dict(x=129),
                      dict(w=0),dict(h=12.5),dict(rgba='sin medir')):
            with self.subTest(fallo=fallo), self.assertRaises(ValueError):
                validar({'motion#3':{**self.ficha,**fallo}})

    def test_cambio_de_pixeles_o_pivote_del_recorte(self):
        for fallo in (dict(rgba='c'*64),dict(x=127),dict(w=127)):
            with self.subTest(fallo=fallo), self.assertRaises(ValueError):
                comparar(self.tabla,{'motion#3':{**self.ficha,**fallo}})

    def test_referencia_parcial_exige_todos_sus_cuadros(self):
        extra={**self.tabla,'motion#4': self.ficha}
        comparar(self.tabla,extra,parcial=True)
        with self.assertRaises(ValueError): comparar(extra,self.tabla,parcial=True)
        with self.assertRaises(ValueError): comparar(self.tabla,extra)

    def test_control_informa_cobertura_y_protege_enlace(self):
        with TemporaryDirectory() as d:
            ref=Path(d)/'referencia.json'
            out=Path(d)/'salida'
            out.mkdir()
            frames={k+'#0':self.ficha for k in CLAVES}
            m=dict(modular=frames,autonomo=frames)
            original=json.dumps({'motion#0':self.ficha})
            ref.write_text(original)
            self.assertEqual(control(m,out,ref)['referencia'],f'1/{len(frames)} recortes coincidentes')
            target=out/'texturas.json'
            target.unlink()
            try: target.symlink_to(ref)
            except OSError: return
            with self.assertRaises(ValueError): control(m,out,ref)
            self.assertEqual(ref.read_text(),original)

    def test_referencia_no_se_sobrescribe(self):
        with TemporaryDirectory() as d:
            out=Path(d)
            frames={k+'#0':self.ficha for k in CLAVES}
            m=dict(modular=frames,autonomo=frames)
            ref=out/'texturas.json'
            ref.write_text('intacto')
            with self.assertRaises(ValueError): control(m,out,ref)
            self.assertEqual(ref.read_text(),'intacto')
if __name__=='__main__': unittest.main()
