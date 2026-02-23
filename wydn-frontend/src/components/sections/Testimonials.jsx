import '../../styles/Testimonials.css';
import bowling from '../../assets/bowling.png';
import pizza from '../../assets/pizza.png';
import hangout from '../../assets/hangout.png';

const testimonials = [
    {
        img: bowling,
        text: "I moved here not knowing anyone and pulled up to a bowling night. Met 4 people I still hang with.",
    },
    {
        img: pizza,
        text: "We posted a last-minute pizza run and had 3 people join. Way better than just texting the group chat.",
    },
    {
        img: hangout,
        text: "Lowkey thought it'd be awkward. It wasn't.",
    }
];

function Testimonials() {
    return (
        <section className="testimonials">
            <div className="testimonials-header">
                <h2>Real People. Real Hangouts.</h2>
                <p>Don't take our word for it.</p>
            </div>
            <div className="testimonials-grid">
                {testimonials.map((t, index) => (
                    <div key={index} className="testimonial-card">
                        <img src={t.img} alt="hangout" className="testimonial-img" />
                        <p className="testimonial-text">"{t.text}"</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Testimonials;