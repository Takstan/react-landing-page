import imgMilkBottles from "../assets/images/mobile/image-gallery-milkbottles.jpg";
import imgOrange from "../assets/images/mobile/image-gallery-orange.jpg";
import imgCone from "../assets/images/mobile/image-gallery-cone.jpg";
import imgSugarCubes from "../assets/images/mobile/image-gallery-sugar-cubes.jpg";

function Gallery() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 mt-5.5">
      <img
        src={imgMilkBottles}
        alt="Milk bottles"
        className="w-full h-full object-cover"
      />
      <img
        src={imgOrange}
        alt="Orange"
        className="w-full h-full object-cover"
      />
      <img src={imgCone} alt="Cone" className="w-full h-full object-cover" />
      <img
        src={imgSugarCubes}
        alt="Sugar cubes"
        className="w-full h-full object-cover"
      />
    </div>
  );
}

export default Gallery;
