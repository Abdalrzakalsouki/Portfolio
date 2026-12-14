import "../css/contact.css";
import { useForm } from "@formspree/react";
import { Formik, Field, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useRef } from "react";
import useAnimation from "../useAnimation";
const Contact = () => {
  const key = import.meta.env.VITE_FORM_ENDPOINT;
  const [, send] = useForm(`${key}`);
  const sectionRef = useRef<HTMLDivElement>(null);
  useAnimation(sectionRef);
  const validationSchema = Yup.object().shape({
    name: Yup.string()
      .nullable()
      .matches(
        /^[\p{L}\p{M}\s'.-]*$/u,
        "Please use letters only"
      ),
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    message: Yup.string().required("Message is required"),
  });
  return (
    <div className="contact-co" id="contact" ref={sectionRef}>
      <h2>Get in touch</h2>
      <Formik
        initialValues={{ name: "", email: "", message: "" }}
        validationSchema={validationSchema}
        onSubmit={async (values, { resetForm, setStatus }) => {
          setStatus(undefined);
          const sent = await send(values).then(
            (result) => result.response?.ok === true,
            () => false
          );
          if (sent) resetForm();
          setStatus(sent ? "sent" : "failed"); // after resetForm, which clears status
        }}
      >
        {({ status, isSubmitting }) => (
          <Form className="contact-form">
            <div>
              <label htmlFor="name"> Name </label>
              <Field
                type="text"
                name="name"
                placeholder="ex: Olivia Anderson"
              />
              <ErrorMessage
                name="name"
                component="div"
                className="erro-message"
              />
            </div>
            <div>
              <label htmlFor="email">
                Email address <span>*</span>
              </label>
              <Field
                type="email"
                name="email"
                placeholder="ex: olivia92@gmail.com"
              />
              <ErrorMessage
                name="email"
                component="div"
                className="erro-message"
              />
            </div>
            <div>
              <label htmlFor="message">
                Message <span>*</span>
              </label>
              <Field
                as="textarea"
                name="message"
                placeholder="ex: Let's connect!"
              />
              <ErrorMessage
                name="message"
                component="div"
                className="erro-message"
              />
            </div>
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Submit"}
            </button>
            <p className="sucess-submition" role="status">
              {status === "sent" && "Message received. I will get back to you soon."}
              {status === "failed" && (
                <>
                  Your message was not sent. Please email me at{" "}
                  <a href="mailto:abdulrzakalsssouki@gmail.com">abdulrzakalsssouki@gmail.com</a>.
                </>
              )}
            </p>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Contact;
