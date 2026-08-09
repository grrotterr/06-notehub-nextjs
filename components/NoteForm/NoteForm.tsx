import {
  Formik,
  Form,
  Field,
  ErrorMessage,
} from "formik";


import * as Yup from "yup";


import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";


import { createNote } from "@/lib/api";


import type { NoteTag } from "@/types/note";


import css from "./NoteForm.module.css";



interface NoteFormProps {

  onCancel: () => void;

}



interface FormValues {

  title: string;

  content: string;

  tag: NoteTag;

}



const tags: NoteTag[] = [

  "Todo",

  "Work",

  "Personal",

  "Meeting",

  "Shopping",

];





const validationSchema = Yup.object({

  title: Yup.string()

    .min(3)

    .max(50)

    .required(),


  content: Yup.string()

    .max(500),


  tag: Yup.string()

    .oneOf(tags)

    .required(),

});





const NoteForm = ({
  onCancel,

}: NoteFormProps) => {



  const queryClient = useQueryClient();




  const mutation = useMutation({

    mutationFn: createNote,


    onSuccess: () => {


      queryClient.invalidateQueries({

        queryKey: ["notes"],

      });


      onCancel();


    },

  });





  return (

    <Formik<FormValues>


      initialValues={{

        title: "",

        content: "",

        tag: "Todo",

      }}


      validationSchema={validationSchema}


      onSubmit={(values) => {

        mutation.mutate(values);

      }}


    >


      <Form className={css.form}>


        <div className={css.formGroup}>

          <label htmlFor="title">

            Title

          </label>


          <Field

            id="title"

            name="title"

            className={css.input}

          />


          <ErrorMessage

            name="title"

            component="span"

            className={css.error}

          />

        </div>




        <div className={css.formGroup}>

          <label htmlFor="content">

            Content

          </label>


          <Field

            as="textarea"

            id="content"

            name="content"

            rows={8}

            className={css.textarea}

          />


          <ErrorMessage

            name="content"

            component="span"

            className={css.error}

          />

        </div>




        <div className={css.formGroup}>


          <label htmlFor="tag">

            Tag

          </label>



          <Field

            as="select"

            id="tag"

            name="tag"

            className={css.select}

          >

            {
              tags.map((tag) => (

                <option

                  key={tag}

                  value={tag}

                >

                  {tag}

                </option>

              ))
            }


          </Field>


          <ErrorMessage

            name="tag"

            component="span"

            className={css.error}

          />

        </div>





        <div className={css.actions}>


          <button

            type="button"

            className={css.cancelButton}

            onClick={onCancel}

          >

            Cancel

          </button>




          <button

            type="submit"

            className={css.submitButton}

            disabled={mutation.isPending}

          >

            {
              mutation.isPending

              ? "Creating..."

              : "Create note"
            }


          </button>


        </div>


      </Form>


    </Formik>

  );

};



export default NoteForm;