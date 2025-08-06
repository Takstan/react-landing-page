import imgEmily from "../assets/images/image-emily.jpg";
import imageThomas from "../assets/images/image-thomas.jpg";
import imgJennie from "../assets/images/image-jennie.jpg";

function Testimonials() {
  return (
    <section className="text-center py-20 px-4">
      <h2 className="font-extrabold tracking-[.275em] text-[#818498] text-sm md:text-base mb-16 uppercase">
        CLIENT TESTIMONIALS
      </h2>

      <div className="flex flex-col md:flex-row  justify-center items-center  gap-15">
        <figure className="flex flex-col items-center text-center space-y-9 max-w-md mx-auto">
          {/* Avatar */}
          <img
            src={imgEmily}
            alt="Emily R."
            className="w-18 h-18 rounded-full object-cover"
          />

          {/* Quote */}
          <blockquote className=" text-[17px] leading-8  font-medium  w-[87%] text-[#818498]">
            We put our trust in Sunnyside and they delivered, making sure our
            needs were met and deadlines were always hit.
          </blockquote>

          {/* Name and title */}
          <figcaption className="space-y-1 ">
            <p className="font-extrabold text-lg text-[#25564b]">Emily R.</p>
            <p className="text-sm text-gray-500">Marketing Director</p>
          </figcaption>
        </figure>

        {/* 2nd */}
        <figure className="flex flex-col items-center text-center space-y-9 max-w-md mx-auto">
          {/* Avatar */}
          <img
            src={imageThomas}
            alt="Thomas S."
            className="w-18 h-18 rounded-full object-cover"
          />

          {/* Quote */}
          <blockquote className=" text-[17px] leading-8  font-medium  w-[90%] text-[#818498]">
            Sunnyside's enthusiasm coupled with their keen interest in our
            brand's success made it a satisfying and enjoyable experience.
          </blockquote>

          {/* Name and title */}
          <figcaption className="space-y-1 ">
            <p className="font-extrabold text-lg text-[#25564b]">Thomas S.</p>
            <p className="text-sm text-gray-500">Chief Operating Officer</p>
          </figcaption>
        </figure>

        {/*3rd*/}
        <figure className="flex flex-col items-center text-center space-y-9 max-w-md mx-auto">
          {/* Avatar */}
          <img
            src={imgJennie}
            alt="Jennie F."
            className="w-18 h-18 rounded-full object-cover"
          />

          {/* Quote */}
          <blockquote className=" text-[17px] leading-8  font-medium  w-[90%] text-[#818498]">
            Incredible end result! Our sales increased over 400% when we
            workedwith Sunnyside. Highly recommended!
          </blockquote>

          {/* Name and title */}
          <figcaption className="space-y-1 ">
            <p className="font-extrabold text-lg text-[#25564b]">Jennie F.</p>
            <p className="text-sm text-gray-500">Business owner</p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export default Testimonials;
