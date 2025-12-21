import styles from './ContactHeader.module.css';
 const ContactHeader = () => {
  return (
    <div className= {`container ${styles.contact_section}`}>
      <h1>Contact Us</h1>
      <p>
        LET'S GET IN TOUCH! We would love to hear from you. Whether you have a question, feedback, or just want to say hello, feel free to reach out to us through the contact form below or via email at.
      </p>
    </div>
  )
}
 export default ContactHeader;