import { MathDisplay } from '../../../components/math/MathDisplay';
import { Vector3DViewer } from '../../../components/math/espace3d/Vector3DViewer';
import { DotProductVisualizer } from '../../../components/math/espace3d/DotProductVisualizer';
import { CrossProductVisualizer } from '../../../components/math/espace3d/CrossProductVisualizer';
import { LinePlaneViewer } from '../../../components/math/espace3d/LinePlaneViewer';
import { DistanceVisualizer } from '../../../components/math/espace3d/DistanceVisualizer';
import { AreaVolumeVisualizer } from '../../../components/math/espace3d/AreaVolumeVisualizer';
import { SphereViewer } from '../../../components/math/espace3d/SphereViewer';
import { SimpleExplanation } from '../../../components/pedagogie/SimpleExplanation';

export function Espace3D() {
  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Géométrie dans l’espace</h1>
        <p className="text-lg text-gray-600">
          Explorez les concepts fondamentaux de la 3D : produit scalaire, produit vectoriel, droites, plans, distances et sphères.
        </p>
      </div>

      <section className="bg-white p-6 rounded-lg shadow-md space-y-4">
        <h2 className="text-3xl font-bold text-blue-700 border-b-2 pb-2">🧭 Vecteurs en 3D</h2>
        <SimpleExplanation
          explanation={{
            simple: "Un vecteur dans l'espace est un objet mathématique qui possède une direction, un sens et une magnitude (ou longueur). On le représente par ses composantes selon les axes x, y et z.",
            advanced: <>Formellement, un vecteur est un élément d'un espace vectoriel. En géométrie euclidienne, il est souvent représenté par un segment orienté, ou par un n-uplet de scalaires (ses coordonnées dans une base donnée). La norme du vecteur <MathDisplay expression="\vec{u} = (x,y,z)" /> est <MathDisplay expression="||\vec{u}|| = \sqrt{x^2+y^2+z^2}" />.</>
          }}
        />
        <p className="text-gray-700 text-lg">
          Un vecteur <MathDisplay expression="\vec{u}" /> est défini par ses coordonnées : <MathDisplay expression="\vec{u} = (x, y, z)" />.
        </p>
        <Vector3DViewer
          vectors={[
            { x: 2, y: 3, z: 1, color: '#3b82f6', label: 'u' },
            { x: 1, y: -2, z: 2, color: '#10b981', label: 'v' }
          ]}
        />
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-bold text-green-700 border-b-2 pb-2">❖ Produit Scalaire</h2>
        <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
          <SimpleExplanation
            explanation={{
              simple: "Le produit scalaire de deux vecteurs est un nombre (un scalaire) qui mesure leur 'alignement'. Si les vecteurs sont orthogonaux (perpendiculaires), leur produit scalaire est nul. S'ils pointent dans des directions similaires, il est positif.",
              advanced: <>Le produit scalaire est une forme bilinéaire, symétrique et définie positive. Il induit la norme euclidienne. La formule <MathDisplay expression="\vec{u}\cdot\vec{v} = \|\vec{u}\| \|\vec{v}\| \cos(\theta)" /> est fondamentale car elle lie l'algèbre (calcul) et la géométrie (longueurs et angles).</>
            }}
          />
          <h3 className="text-xl font-semibold">Formules</h3>
          <p>Avec les coordonnées :</p>
          <MathDisplay expression="\vec{u}\cdot\vec{v} = x_u x_v + y_u y_v + z_u z_v" block />
          <p>Avec les normes et l'angle :</p>
          <MathDisplay expression="\vec{u}\cdot\vec{v} = \|\vec{u}\| \cdot \|\vec{v}\| \cdot \cos(\theta)" block />
          <h3 className="text-xl font-semibold">Applications</h3>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Calculer l'angle <MathDisplay expression="\theta" /> entre deux vecteurs.</li>
            <li>
              Vérifier l'orthogonalité : <MathDisplay expression="\vec{u} \perp \vec{v} \iff \vec{u}\cdot\vec{v} = 0" />.
            </li>
            <li>Calculer la projection d'un vecteur sur un autre.</li>
          </ul>
        </div>
        <DotProductVisualizer />
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-bold text-purple-700 border-b-2 pb-2">❖ Produit Vectoriel</h2>
        <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
          <SimpleExplanation
            explanation={{
              simple: <>Le produit vectoriel de deux vecteurs non colinéaires <MathDisplay expression='\vec{u}'/> et <MathDisplay expression='\vec{v}'/> est un nouveau vecteur <MathDisplay expression='\vec{w}'/> qui est perpendiculaire à la fois à <MathDisplay expression='\vec{u}'/> et <MathDisplay expression='\vec{v}'/>. Sa direction est donnée par la règle de la main droite.</>,
              advanced: <>Le produit vectoriel est une opération bilinéaire et antisymétrique. Sa norme <MathDisplay expression="||\vec{u} \times \vec{v}|| = ||\vec{u}|| ||\vec{v}|| |\sin(\theta)|" /> correspond à l'aire du parallélogramme défini par <MathDisplay expression='\vec{u}'/> et <MathDisplay expression="\vec{v}"/>_ Le vecteur résultant est orthogonal au plan engendré par <MathDisplay expression="\vec{u}"/> et <MathDisplay expression="\vec{v}"/>.</>
            }}
          />
          <MathDisplay expression="\vec{w} = \vec{u} \times \vec{v} = \begin{pmatrix} y_u z_v - z_u y_v \\ z_u x_v - x_u z_v \\ x_u y_v - y_u x_v \end{pmatrix}" block />
          <h3 className="text-xl font-semibold">Applications</h3>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>
              Trouver un vecteur normal à un plan défini par deux vecteurs.
            </li>
            <li>
              Calculer l'aire d'un parallélogramme : <MathDisplay expression="A = \|\vec{u} \times \vec{v}\|" />.
            </li>
             <li>
              Calculer l'aire d'un triangle : <MathDisplay expression="A = \frac{1}{2} \|\vec{u} \times \vec{v}\|" />.
            </li>
          </ul>
        </div>
        <CrossProductVisualizer />
      </section>
      
       <section className="space-y-6">
        <h2 className="text-3xl font-bold text-red-700 border-b-2 pb-2">❖ Produit Mixte et Volume</h2>
        <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
          <SimpleExplanation
            explanation={{
              simple: <>Le produit mixte de trois vecteurs <MathDisplay expression='\vec{u}'/>, <MathDisplay expression='\vec{v}'/>, et <MathDisplay expression='\vec{w}'/> est un scalaire qui représente le volume (avec signe) du parallélépipède formé par ces trois vecteurs.</>,
              advanced: "Le produit mixte est une forme trilinéaire alternée. Sa valeur absolue est le volume du parallélépipède sous-tendu par les trois vecteurs. Si le produit mixte est nul, les trois vecteurs sont coplanaires (ils appartiennent au même plan)."
            }}
          />
          <p>Le produit mixte se calcule comme le produit scalaire du premier vecteur avec le produit vectoriel des deux autres :</p>
          <MathDisplay expression="[\vec{u}, \vec{v}, \vec{w}] = \vec{u} \cdot (\vec{v} \times \vec{w})" block />
          <p>On peut aussi le calculer avec le déterminant des coordonnées des trois vecteurs :</p>
          <MathDisplay expression="\det(\vec{u}, \vec{v}, \vec{w}) = \begin{vmatrix} x_u & x_v & x_w \\ y_u & y_v & y_w \\ z_u & z_v & z_w \end{vmatrix}" block />
           <h3 className="text-xl font-semibold">Application</h3>
           <p>Le volume <MathDisplay expression='V'/> du parallélépipède est la valeur absolue du produit mixte :</p>
          <MathDisplay expression="V = |\vec{u} \cdot (\vec{v} \times \vec{w})|" block />
        </div>
        <AreaVolumeVisualizer />
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-bold text-yellow-700 border-b-2 pb-2">❖ Droites et Plans</h2>
        <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
          <h3 className="text-xl font-semibold">Équation d'une droite</h3>
          <p>
            Une droite passant par un point <MathDisplay expression="A(x_A, y_A, z_A)" /> et dirigée par un vecteur <MathDisplay expression="\vec{u}(a,b,c)" /> peut être représentée par :
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>
              <strong>Représentation paramétrique :</strong>{' '}
              <MathDisplay expression="\begin{cases} x = x_A + t \cdot a \\ y = y_A + t \cdot b \\ z = z_A + t \cdot c \end{cases}, t \in \mathbb{R}" />
            </li>
          </ul>
           <h3 className="text-xl font-semibold">Équation d'un plan</h3>
          <p>
            Un plan passant par un point <MathDisplay expression="A(x_A, y_A, z_A)" /> et ayant pour vecteur normal <MathDisplay expression="\vec{n}(a,b,c)" /> a pour :
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>
              <strong>Équation cartésienne :</strong> <MathDisplay expression="a(x - x_A) + b(y - y_A) + c(z - z_A) = 0" />, qui se simplifie en <MathDisplay expression="ax+by+cz+d=0" />.
            </li>
          </ul>
        </div>
        <LinePlaneViewer />
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-bold text-indigo-700 border-b-2 pb-2">
          ❖ Distances
        </h2>
        <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
            <h3 className="text-xl font-semibold">Distance d'un point à un plan</h3>
            <p>La distance du point <MathDisplay expression="M(x_M, y_M, z_M)"/> au plan <MathDisplay expression="\mathcal{P}"/> d'équation <MathDisplay expression="ax+by+cz+d=0"/> est :</p>
            <MathDisplay expression="d(M, \mathcal{P}) = \frac{|ax_M+by_M+cz_M+d|}{\sqrt{a^2+b^2+c^2}}" block />
            
            <h3 className="text-xl font-semibold">Distance d'un point à une droite</h3>
            <p>La distance du point <MathDisplay expression="M"/> à la droite <MathDisplay expression="\mathcal{D}"/> passant par <MathDisplay expression="A"/> et de vecteur directeur <MathDisplay expression="\vec{u}"/> est :</p>
            <MathDisplay expression="d(M, \mathcal{D}) = \frac{\|\vec{AM} \times \vec{u}\|}{\|\vec{u}\|}" block />
        </div>
        <DistanceVisualizer />
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-bold text-pink-700 border-b-2 pb-2">❖ La Sphère</h2>
        <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
           <SimpleExplanation
            explanation={{
              simple: "Une sphère est l'ensemble de tous les points de l'espace situés à une distance constante (le rayon) d'un point fixe (le centre).",
              advanced: <>C'est le lieu géométrique des points M(x,y,z) tels que la distance du centre <MathDisplay expression="\Omega(a,b,c)"/> à M est égale au rayon R. Cette condition se traduit par l'équation <MathDisplay expression="||\vec{\Omega M}|| = R"/>, qui au carré donne la forme cartésienne.</>
            }}
          />
          <p>
            L'équation cartésienne d'une sphère de centre <MathDisplay expression="\Omega(a,b,c)" /> et de rayon <MathDisplay expression="R" /> est :
          </p>
          <MathDisplay expression="(x-a)^2 + (y-b)^2 + (z-c)^2 = R^2" block />
           <p>Une autre forme de l'équation est <MathDisplay expression="x^2+y^2+z^2-2ax-2by-2cz+d=0"/>, avec <MathDisplay expression="d = a^2+b^2+c^2-R^2"/>.</p>
        </div>
        <SphereViewer />
      </section>
    </div>
  );
}

