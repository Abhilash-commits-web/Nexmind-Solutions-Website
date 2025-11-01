'use server'

export interface ContactFormData {
  name: string
  email: string
  company: string
  role: string
  callVolume: string
  message: string
}

export interface ContactFormResponse {
  success: boolean
  message: string
}

export async function submitContactForm(data: ContactFormData): Promise<ContactFormResponse> {
  try {
    // Validate required fields
    if (!data.name || !data.email || !data.company || !data.role) {
      return {
        success: false,
        message: 'Please fill in all required fields.',
      }
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(data.email)) {
      return {
        success: false,
        message: 'Please enter a valid email address.',
      }
    }

    // TODO: Replace with your actual CRM/Email service integration
    // Examples:
    // - Send to HubSpot/Salesforce CRM
    // - Send email via SendGrid/Postmark
    // - Save to database

    // For now, we'll simulate a successful submission
    // In production, you would do something like:
    /*
    const response = await fetch(process.env.CRM_API_URL!, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.CRM_API_KEY}`,
      },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        company: data.company,
        role: data.role,
        callVolume: data.callVolume,
        message: data.message,
        source: 'website-contact-form',
        timestamp: new Date().toISOString(),
      }),
    })

    if (!response.ok) {
      throw new Error('Failed to submit form')
    }
    */

    // Log the submission (in development)
    if (process.env.NODE_ENV === 'development') {
      console.log('Contact form submission:', {
        name: data.name,
        email: data.email,
        company: data.company,
        role: data.role,
        callVolume: data.callVolume,
        message: data.message,
        timestamp: new Date().toISOString(),
      })
    }

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    return {
      success: true,
      message: 'Thank you! We\'ll be in touch within 24 hours to schedule your demo.',
    }
  } catch (error) {
    console.error('Contact form error:', error)
    return {
      success: false,
      message: 'Something went wrong. Please try again or email us at info@nexmind.co.in',
    }
  }
}
