'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { submitTestimonial, fileToBase64 } from '@/lib/api/testimonialService'
import { Loader2, Upload, Star, X, CheckCircle2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const MAX_FEEDBACK_LENGTH = 500

const testimonialFormSchema = z.object({
  name: z.string().min(2, { message: 'Name should be at least 2 characters.' }).optional().or(z.literal('')),
  email: z.string().email({ message: 'Enter a valid email address.' }).optional().or(z.literal('')),
  rating: z.number().min(1, { message: 'Please select a star rating.' }).max(5),
  feedback: z.string()
    .min(10, { message: 'Please write at least 10 characters.' })
    .max(MAX_FEEDBACK_LENGTH, { message: `Please keep your review under ${MAX_FEEDBACK_LENGTH} characters.` }),
  photo: z.instanceof(File).optional(),
})

type TestimonialFormValues = z.infer<typeof testimonialFormSchema>

interface TestimonialFormProps {
  onSuccess?: () => void
}

export function TestimonialForm({ onSuccess }: TestimonialFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)
  const [hoveredStar, setHoveredStar] = useState<number | null>(null)

  const form = useForm<TestimonialFormValues>({
    resolver: zodResolver(testimonialFormSchema),
    defaultValues: {
      name: '',
      email: '',
      rating: 0,
      feedback: '',
      photo: undefined,
    },
  })

  const onSubmit = async (values: TestimonialFormValues) => {
    setIsSubmitting(true)
    try {
      let photoBase64: string | undefined

      if (values.photo) {
        photoBase64 = await fileToBase64(values.photo)
      }

      await submitTestimonial({
        name: values.name || 'Anonymous Customer',
        email: values.email || '',
        rating: values.rating,
        feedback: values.feedback,
        photo: photoBase64,
      })

      setIsSuccess(true)
      toast.success('Thanks for your review!', {
        description: 'Your beautiful feedback was submitted successfully.',
      })
      setTimeout(() => {
        setIsSuccess(false)
        form.reset()
        setPhotoPreview(null)
        onSuccess?.()
      }, 3000)
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Please try again.'
      toast.error('Could not submit review', { description: errorMessage })
      setIsSubmitting(false)
    }
  }

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast.error('Image must be smaller than 10MB.')
        return
      }
      form.setValue('photo', file)
      const reader = new FileReader()
      reader.onload = (e) => setPhotoPreview(e.target?.result as string)
      reader.readAsDataURL(file)
    }
  }

  if (isSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-2xl mx-auto bg-white/70 backdrop-blur-2xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.06)] rounded-[2.5rem] p-12 text-center flex flex-col items-center justify-center min-h-[400px]"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
        >
          <CheckCircle2 className="w-24 h-24 text-green-500 mb-6" />
        </motion.div>
        <h3 className="text-3xl font-serif text-wood-dark mb-4">Thank You!</h3>
        <p className="text-muted-foreground text-lg max-w-md mx-auto">
          Your feedback helps us grow and means the world to our team.
        </p>
      </motion.div>
    )
  }

  return (
    <div className="w-full max-w-3xl mx-auto relative group">
      {/* Soft background glow */}
      <div className="absolute -inset-4 bg-gradient-to-r from-wood-light/10 via-amber-100/20 to-wood-light/10 rounded-[3rem] blur-xl opacity-50 -z-10 transition-opacity duration-500 group-hover:opacity-100" />
      
      <div className="bg-white/80 backdrop-blur-3xl border border-white/80 shadow-2xl shadow-wood-dark/5 rounded-[2.5rem] p-6 md:p-10 lg:p-12 overflow-hidden relative">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 relative z-10">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-serif text-wood-dark mb-3">Share Your Experience</h2>
              <p className="text-wood-medium/80 text-sm max-w-md mx-auto">We&apos;d love to hear about your journey with our products. Your story inspires us to create better.</p>
            </div>

            {/* Rating Section - Prominent */}
            <FormField
              control={form.control}
              name="rating"
              render={({ field }) => (
                <FormItem className="space-y-4 bg-wood-light/5 p-8 rounded-3xl border border-wood-light/10">
                  <FormLabel className="text-xs font-bold tracking-widest uppercase text-wood-dark/70 text-center block">
                    How would you rate your product?
                  </FormLabel>
                  <FormControl>
                    <div className="flex justify-center gap-3 md:gap-5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          disabled={isSubmitting}
                          onClick={() => field.onChange(star)}
                          onMouseEnter={() => setHoveredStar(star)}
                          onMouseLeave={() => setHoveredStar(null)}
                          className="relative outline-none transition-transform hover:scale-125 focus-visible:scale-125 active:scale-90"
                        >
                          <Star
                            className={`h-10 w-10 md:h-12 md:w-12 transition-all duration-300 ${
                              star <= (hoveredStar || field.value)
                                ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_12px_rgba(251,191,36,0.5)]'
                                : 'text-muted-foreground/30 hover:text-amber-400/50'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </FormControl>
                  <FormMessage className="text-center" />
                </FormItem>
              )}
            />

            {/* Feedback Textarea */}
            <FormField
              control={form.control}
              name="feedback"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-bold tracking-widest uppercase text-wood-dark/70 ml-2">Your Review</FormLabel>
                  <FormControl>
                    <div className="relative group/textarea">
                      <Textarea
                        placeholder="Tell us about the quality, delivery, and how it looks in your space..."
                        rows={5}
                        {...field}
                        disabled={isSubmitting}
                        className="rounded-3xl border-border/40 bg-white/50 focus:bg-white focus:border-wood-light focus:ring-4 focus:ring-wood-light/10 p-6 font-serif text-lg leading-relaxed resize-none shadow-inner transition-all duration-300"
                      />
                      <div className="absolute bottom-5 right-6 text-xs font-bold text-muted-foreground/40 tracking-widest uppercase bg-white/80 backdrop-blur px-2 py-1 rounded-full pointer-events-none transition-opacity opacity-0 group-focus-within/textarea:opacity-100">
                        {field.value?.length || 0} / {MAX_FEEDBACK_LENGTH}
                      </div>
                    </div>
                  </FormControl>
                  <FormMessage className="ml-2" />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-bold tracking-widest uppercase text-wood-dark/70 ml-2">Name <span className="text-muted-foreground/50 font-normal normal-case">(Optional)</span></FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="To display on your review" 
                        {...field} 
                        disabled={isSubmitting} 
                        className="rounded-2xl border-border/40 bg-white/50 focus:bg-white focus:border-wood-light focus:ring-4 focus:ring-wood-light/10 h-14 px-6 text-base shadow-inner transition-all duration-300"
                      />
                    </FormControl>
                    <FormMessage className="ml-2" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-bold tracking-widest uppercase text-wood-dark/70 ml-2">Email <span className="text-muted-foreground/50 font-normal normal-case">(Private)</span></FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="For follow-up only"
                        {...field}
                        disabled={isSubmitting}
                        className="rounded-2xl border-border/40 bg-white/50 focus:bg-white focus:border-wood-light focus:ring-4 focus:ring-wood-light/10 h-14 px-6 text-base shadow-inner transition-all duration-300"
                      />
                    </FormControl>
                    <FormMessage className="ml-2" />
                  </FormItem>
                )}
              />
            </div>

            {/* Photo Upload */}
            <FormField
              control={form.control}
              name="photo"
              render={() => (
                <FormItem>
                  <FormLabel className="text-xs font-bold tracking-widest uppercase text-wood-dark/70 ml-2">Upload a Photo <span className="text-muted-foreground/50 font-normal normal-case">(Optional but loved!)</span></FormLabel>
                  <FormControl>
                    <div className="space-y-4">
                      {!photoPreview ? (
                        <div className="relative group/upload">
                          <Input
                            type="file"
                            accept="image/*"
                            onChange={handlePhotoChange}
                            disabled={isSubmitting}
                            className="hidden"
                            id="photo-upload"
                          />
                          <label 
                            htmlFor="photo-upload"
                            className="flex flex-col items-center justify-center w-full h-40 rounded-3xl border-2 border-dashed border-wood-light/30 bg-wood-light/5 cursor-pointer hover:bg-wood-light/10 hover:border-wood-light/50 transition-all duration-300 active:scale-[0.99]"
                          >
                            <motion.div 
                              whileHover={{ y: -4 }}
                              className="bg-white p-4 rounded-full shadow-sm mb-3 text-wood-light"
                            >
                              <Upload className="h-6 w-6" />
                            </motion.div>
                            <span className="text-sm font-bold text-wood-dark">Click to upload a photo of your product</span>
                            <span className="text-xs text-muted-foreground mt-1">JPEG, PNG up to 10MB</span>
                          </label>
                        </div>
                      ) : (
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="relative w-full aspect-video md:aspect-[21/9] rounded-3xl overflow-hidden shadow-xl ring-4 ring-white/50"
                        >
                          <Image
                            src={photoPreview}
                            alt="Preview"
                            fill
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                          <button 
                            type="button"
                            onClick={() => { setPhotoPreview(null); form.setValue('photo', undefined) }}
                            className="absolute top-4 right-4 h-10 w-10 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/60 transition-colors shadow-lg"
                          >
                            <X className="h-5 w-5" />
                          </button>
                        </motion.div>
                      )}
                    </div>
                  </FormControl>
                  <FormMessage className="ml-2" />
                </FormItem>
              )}
            />

            <div className="pt-4">
              <Button 
                type="submit" 
                disabled={isSubmitting} 
                className="w-full h-16 rounded-2xl bg-wood-dark hover:bg-wood-medium text-white font-bold tracking-[0.1em] uppercase shadow-xl shadow-wood-dark/20 transition-all duration-300 hover:shadow-2xl active:scale-[0.98]"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-3">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Submitting...
                  </span>
                ) : (
                  'Submit Review'
                )}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  )
}
