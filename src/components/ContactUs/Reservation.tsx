
import { useState, type FormEvent } from 'react'
import interiorImage from '../../../assets/environment/interior_env3.jpg'

type ReservationStep = 1 | 2 | 3
type Preference = 'Inside' | 'Outside'

const lunchTimes = Array.from({ length: 11 }, (_, index) => {
  const totalMinutes = 12 * 60 + index * 15
  const hours = String(Math.floor(totalMinutes / 60)).padStart(2, '0')
  const minutes = String(totalMinutes % 60).padStart(2, '0')

  return `${hours}:${minutes}`
})

const dinnerTimes = Array.from({ length: 13 }, (_, index) => {
  const totalMinutes = 18 * 60 + index * 15
  const hours = String(Math.floor(totalMinutes / 60)).padStart(2, '0')
  const minutes = String(totalMinutes % 60).padStart(2, '0')

  return `${hours}:${minutes}`
})

function getDateKey(date: Date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function getCalendarDays(month: Date) {
  const year = month.getFullYear()
  const monthIndex = month.getMonth()

  const firstDay = new Date(year, monthIndex, 1)
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()

  // Monday-first calendar.
  const offset = (firstDay.getDay() + 6) % 7

  return [
    ...Array.from({ length: offset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ]
}

function formatDate(date: string) {
  if (!date) return 'Choose a date'

  return new Date(`${date}T12:00:00`).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

function Reservation() {
  const [step, setStep] = useState<ReservationStep>(1)

  const [guests, setGuests] = useState(2)
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [preference, setPreference] = useState<Preference>('Inside')

  const [calendarMonth, setCalendarMonth] = useState(
    () => new Date(new Date().getFullYear(), new Date().getMonth(), 1),
  )

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [requests, setRequests] = useState('')

  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const minimumDate = getDateKey(today)
  const calendarDays = getCalendarDays(calendarMonth)

  const monthLabel = calendarMonth.toLocaleDateString('en-GB', {
    month: 'long',
    year: 'numeric',
  })

  const isCurrentMonth =
    calendarMonth.getFullYear() === today.getFullYear() &&
    calendarMonth.getMonth() === today.getMonth()

  const changeMonth = (amount: number) => {
    setCalendarMonth(
      new Date(
        calendarMonth.getFullYear(),
        calendarMonth.getMonth() + amount,
        1,
      ),
    )
  }

  const selectDate = (day: number) => {
    const selectedDate = new Date(
      calendarMonth.getFullYear(),
      calendarMonth.getMonth(),
      day,
    )

    const dateKey = getDateKey(selectedDate)

    if (dateKey < minimumDate) return

    setDate(dateKey)
    setTime('')
    setError('')
  }

  const handleStepOne = () => {
    if (!date) {
      setError('Please choose a reservation date.')
      return
    }

    if (!time) {
      setError('Please choose a reservation time.')
      return
    }

    setError('')
    setStep(2)
  }

  const handleStepTwo = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError('Please complete all required contact details.')
      return
    }

    setError('')
    setStep(3)
  }

  const handleFinalSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')

    // This is a front-end demonstration.
    // Connect a booking service or backend before accepting real reservations.
    setSubmitted(true)
  }

  const resetReservation = () => {
    setStep(1)
    setGuests(2)
    setDate('')
    setTime('')
    setPreference('Inside')
    setName('')
    setEmail('')
    setPhone('')
    setRequests('')
    setSubmitted(false)
    setError('')
    setCalendarMonth(new Date(new Date().getFullYear(), new Date().getMonth(), 1))
  }

  const inputClass =
    'w-full border border-[#806342]/40 bg-[#21170f] px-4 py-3 text-sm text-cafe-cream outline-none transition placeholder:text-cafe-muted/60 focus:border-cafe-gold'

  const labelClass =
    'mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-cafe-gold'

  const sectionHeadingClass =
    'mb-5 font-cafe text-2xl text-cafe-cream'

  const primaryButtonClass =
    'cursor-pointer inline-flex items-center justify-center border border-cafe-gold bg-cafe-gold px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#21170f] transition duration-300 hover:bg-transparent hover:text-cafe-gold disabled:cursor-not-allowed disabled:opacity-40'

  const secondaryButtonClass =
    'cursor-pointer inline-flex items-center justify-center border border-[#806342]/50 px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-cafe-gold transition duration-300 hover:border-cafe-gold hover:bg-cafe-gold/10'

  return (
    <section className="relative w-full overflow-hidden bg-[#21170f] px-4 py-16 sm:px-8 lg:px-12 xl:px-16 md:py-24">
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-cafe-gold/[0.04] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-[#9b6236]/[0.06] blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-none items-start gap-10 lg:grid-cols-[minmax(0,1.85fr)_minmax(320px,0.8fr)] xl:gap-14">
        {/* Main reservation area */}
        <div className="min-w-0 border border-[#806342]/30 bg-[#2a1e15]/80 px-5 py-10 shadow-2xl sm:px-8 lg:px-10 xl:px-14 md:py-14">
          {/* Heading */}
          <div className="mb-10 text-center">
            <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.35em] text-cafe-gold">
              Café Regina · Zelzate
            </span>

            <h2 className="font-cafe text-4xl text-cafe-cream sm:text-5xl">
              Reserve a Table
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-cafe-muted">
              Make yourself at home. Choose your preferred date and time,
              and let us prepare a table for you.
            </p>
          </div>

          {/* Progress */}
          {!submitted && (
            <div className="mb-12 grid grid-cols-3 gap-3">
              {[
                { number: 1, label: 'Your table' },
                { number: 2, label: 'Your details' },
                { number: 3, label: 'Review' },
              ].map((item) => (
                <div key={item.number} className="text-center">
                  <div
                    className={`mx-auto mb-3 flex h-9 w-9 items-center justify-center rounded-full border text-xs transition ${
                      step >= item.number
                        ? 'border-cafe-gold bg-cafe-gold text-[#21170f]'
                        : 'border-[#806342]/50 text-cafe-muted'
                    }`}
                  >
                    {item.number}
                  </div>

                  <span
                    className={`text-[10px] font-semibold uppercase tracking-[0.15em] sm:text-xs ${
                      step >= item.number
                        ? 'text-cafe-gold'
                        : 'text-cafe-muted'
                    }`}
                  >
                    {item.label}
                  </span>

                  <div
                    className={`mt-3 h-px ${
                      step >= item.number
                        ? 'bg-cafe-gold/70'
                        : 'bg-[#806342]/30'
                    }`}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Success message */}
          {submitted ? (
            <div className="py-12 text-center">
              <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-cafe-gold/60 text-3xl text-cafe-gold">
                ✓
              </div>

              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-cafe-gold">
                Thank you
              </span>

              <h3 className="mt-4 font-cafe text-3xl text-cafe-cream sm:text-4xl">
                Your request is ready
              </h3>

              <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-cafe-muted">
                Thank you, {name}. Your reservation details have been
                reviewed on this page. This demonstration does not send
                a booking to Café Regina yet.
              </p>

              <div className="mx-auto mt-8 max-w-md border border-[#806342]/40 bg-[#21170f] p-6 text-left">
                <p className="text-xs uppercase tracking-[0.2em] text-cafe-gold">
                  Reservation summary
                </p>

                <div className="mt-5 space-y-3 text-sm text-cafe-muted">
                  <div className="flex justify-between gap-4">
                    <span>Guests</span>
                    <span className="text-cafe-cream">{guests}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>Date</span>
                    <span className="text-right text-cafe-cream">
                      {formatDate(date)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>Time</span>
                    <span className="text-cafe-cream">{time}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>Seating</span>
                    <span className="text-cafe-cream">{preference}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={resetReservation}
                className={`${primaryButtonClass} mt-9`}
              >
                Make another request
              </button>
            </div>
          ) : (
            <>
              {/* STEP 1 */}
              {step === 1 && (
                <div className="space-y-12">
                  {/* Guests */}
                  <div>
                    <h3 className={sectionHeadingClass}>
                      How many guests?
                    </h3>

                    <p className="mb-5 text-sm text-cafe-muted">
                      Select the number of people joining you.
                    </p>

                    <div className="flex w-full flex-nowrap items-center gap-2 overflow-x-auto pb-2 sm:gap-3">
                      {[1, 2, 3, 4, 5, 6].map((number) => (
                        <button
                          key={number}
                          type="button"
                          onClick={() => setGuests(number)}
                          aria-pressed={guests === number}
                          className={`cursor-pointer flex h-12 min-w-0 flex-1 items-center justify-center rounded-sm border font-cafe text-lg transition-all duration-300 ${
                            guests === number
                              ? 'border-cafe-gold bg-cafe-gold text-[#21170f]'
                              : 'border-[#806342]/40 bg-[#21170f] text-cafe-cream hover:border-cafe-gold/70 hover:text-cafe-gold'
                          }`}
                        >
                          {number}
                        </button>
                      ))}

                      <button
                        type="button"
                        onClick={() => setGuests(guests > 6 ? guests : 7)}
                        aria-pressed={guests > 6}
                        className={`cursor-pointer h-12 shrink-0 rounded-sm border px-5 text-xs font-semibold uppercase tracking-widest transition-all duration-300 ${
                          guests > 6
                            ? 'border-cafe-gold bg-cafe-gold text-[#21170f]'
                            : 'border-[#806342]/40 bg-[#21170f] text-cafe-gold hover:border-cafe-gold'
                        }`}
                      >
                        More
                      </button>
                    </div>

                    {guests > 6 && (
                      <div className="mt-5 max-w-xs">
                        <label htmlFor="guest-count" className={labelClass}>
                          Number of guests
                        </label>

                        <input
                          id="guest-count"
                          type="number"
                          min={7}
                          max={30}
                          value={guests}
                          onChange={(event) => {
                            const value = Number(event.target.value)
                            setGuests(Math.min(30, Math.max(7, value || 7)))
                          }}
                          className={inputClass}
                        />

                        <p className="mt-2 text-xs text-cafe-muted">
                          For larger groups, please contact us directly.
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Date */}
                  <div>
                    <h3 className={sectionHeadingClass}>
                      Choose your date
                    </h3>

                    <p className="mb-5 text-sm text-cafe-muted">
                      Select a date from the calendar.
                    </p>

                    <div className="border border-[#806342]/40 bg-[#21170f] p-4 sm:p-6">
                      {/* Calendar header */}
                      <div className="mb-6 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => changeMonth(-1)}
                          disabled={isCurrentMonth}
                          aria-label="Previous month"
                          className="cursor-pointer flex h-9 w-9 items-center justify-center border border-[#806342]/40 text-lg text-cafe-gold transition hover:border-cafe-gold disabled:cursor-not-allowed disabled:opacity-25"
                        >
                          ‹
                        </button>

                        <h4 className="font-cafe text-xl text-cafe-cream">
                          {monthLabel}
                        </h4>

                        <button
                          type="button"
                          onClick={() => changeMonth(1)}
                          aria-label="Next month"
                          className="cursor-pointer flex h-9 w-9 items-center justify-center border border-[#806342]/40 text-lg text-cafe-gold transition hover:border-cafe-gold"
                        >
                          ›
                        </button>
                      </div>

                      {/* Weekday labels */}
                      <div className="mb-4 grid grid-cols-7 gap-2">
                        {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((day) => (
                            <div
                            key={day}
                            className="py-3 text-center text-sm font-semibold uppercase tracking-[0.12em] text-[#c5a875] sm:text-base lg:text-lg"
                            >
                            {day}
                            </div>
                        ))}
                        </div>

                      {/* Calendar dates */}
                      <div className="grid grid-cols-7 gap-1">
                        {calendarDays.map((day, index) => {
                          if (day === null) {
                            return <div key={`empty-${index}`} />
                          }

                          const currentDate = new Date(
                            calendarMonth.getFullYear(),
                            calendarMonth.getMonth(),
                            day,
                          )

                          const dateKey = getDateKey(currentDate)
                          const isPast = dateKey < minimumDate
                          const isSelected = date === dateKey
                          const isToday = dateKey === minimumDate

                          return (
                            <button
                              key={dateKey}
                              type="button"
                              disabled={isPast}
                              onClick={() => selectDate(day)}
                              aria-pressed={isSelected}
                              aria-label={currentDate.toLocaleDateString(
                                'en-GB',
                                {
                                  day: 'numeric',
                                  month: 'long',
                                  year: 'numeric',
                                },
                              )}
                              className={`cursor-pointer aspect-square min-w-0 rounded-sm border text-base font-medium transition-all duration-200 sm:text-lg lg:text-xl ${
                                isSelected
                                    ? 'border-cafe-gold bg-cafe-gold font-bold text-[#21170f] shadow-[0_0_14px_rgba(197,168,117,0.2)]'
                                    : isPast
                                    ? 'cursor-not-allowed border-[#806342]/10 bg-[#21170f] text-[#806342]/30'
                                    : isToday
                                        ? 'border-cafe-gold/70 bg-[#38291d] text-[#e2c995] hover:bg-cafe-gold/20'
                                        : 'border-[#806342]/30 bg-[#302319] text-[#d6c3a3] hover:border-cafe-gold hover:bg-[#493522] hover:text-[#f1d9a8]'
                                }`}
                            >
                              {day}
                            </button>
                          )
                        })}
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-[#806342]/30 pt-4 text-[10px] uppercase tracking-wider text-cafe-muted">
                        <span className="flex items-center gap-2">
                          <span className="h-3 w-3 rounded-sm bg-cafe-gold" />
                          Selected
                        </span>

                        <span className="flex items-center gap-2">
                          <span className="h-3 w-3 rounded-sm border border-cafe-gold" />
                          Today
                        </span>
                      </div>
                    </div>

                    {date && (
                      <p className="mt-4 text-sm text-cafe-gold">
                        Selected date: {formatDate(date)}
                      </p>
                    )}
                  </div>

                  {/* Time slots - only shown after selecting a date */}
                  {date && (
                    <div>
                      <h3 className={sectionHeadingClass}>
                        Choose your time
                      </h3>

                      <p className="mb-6 text-sm text-cafe-muted">
                        Select one of the available reservation times.
                      </p>

                      {/* Lunch */}
                      <div className="mb-8">
                        <div className="mb-4 flex items-center gap-3">
                          <span className="text-lg text-cafe-gold">☼</span>
                          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-cafe-gold">
                            Lunch
                          </h4>
                          <span className="text-xs text-cafe-muted">
                            12:00 – 14:30
                          </span>
                        </div>

                        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5 xl:grid-cols-6">
                          {lunchTimes.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => {
                                setTime(slot)
                                setError('')
                              }}
                              aria-pressed={time === slot}
                              className={`border py-3 text-sm transition duration-200 ${
                                time === slot
                                  ? 'border-cafe-gold bg-cafe-gold text-[#21170f]'
                                  : 'border-[#806342]/40 bg-[#21170f] text-cafe-cream hover:border-cafe-gold hover:text-cafe-gold'
                              }`}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Dinner */}
                      <div>
                        <div className="mb-4 flex items-center gap-3">
                          <span className="text-lg text-cafe-gold">☾</span>
                          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-cafe-gold">
                            Dinner
                          </h4>
                          <span className="text-xs text-cafe-muted">
                            18:00 – 21:00
                          </span>
                        </div>

                        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5 xl:grid-cols-6">
                          {dinnerTimes.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => {
                                setTime(slot)
                                setError('')
                              }}
                              aria-pressed={time === slot}
                              className={`border py-3 text-sm transition duration-200 ${
                                time === slot
                                  ? 'border-cafe-gold bg-cafe-gold text-[#21170f]'
                                  : 'border-[#806342]/40 bg-[#21170f] text-cafe-cream hover:border-cafe-gold hover:text-cafe-gold'
                              }`}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Seating preference */}
                  <div>
                    <h3 className={sectionHeadingClass}>
                      Seating preference
                    </h3>

                    <p className="mb-5 text-sm text-cafe-muted">
                      Where would you prefer to enjoy your visit?
                    </p>

                    <div className="grid grid-cols-2 gap-3">
                      {(['Inside', 'Outside'] as Preference[]).map(
                        (option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setPreference(option)}
                            aria-pressed={preference === option}
                            className={`cursor-pointer border px-4 py-4 text-xs font-semibold uppercase tracking-[0.2em] transition duration-300 ${
                              preference === option
                                ? 'border-cafe-gold bg-cafe-gold/10 text-cafe-gold'
                                : 'border-[#806342]/40 text-cafe-muted hover:border-cafe-gold/70 hover:text-cafe-gold'
                            }`}
                          >
                            {option}
                          </button>
                        ),
                      )}
                    </div>
                  </div>

                  {error && (
                    <p role="alert" className="text-sm text-red-300">
                      {error}
                    </p>
                  )}

                  <div className="flex justify-end border-t border-[#806342]/30 pt-8">
                    <button
                      type="button"
                      onClick={handleStepOne}
                      className={primaryButtonClass}
                    >
                      Continue
                      <span className="ml-3">→</span>
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <form onSubmit={handleStepTwo} className="space-y-9">
                  <div>
                    <h3 className={sectionHeadingClass}>
                      Your contact details
                    </h3>

                    <p className="text-sm leading-7 text-cafe-muted">
                      Please leave your details so we can identify your
                      reservation request.
                    </p>
                  </div>

                  <div>
                    <label htmlFor="reservation-name" className={labelClass}>
                      Full name *
                    </label>

                    <input
                      id="reservation-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Your name"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="reservation-email" className={labelClass}>
                      Email address *
                    </label>

                    <input
                      id="reservation-email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="you@example.com"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="reservation-phone" className={labelClass}>
                      Phone number *
                    </label>

                    <input
                      id="reservation-phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      placeholder="+32 ..."
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="reservation-requests"
                      className={labelClass}
                    >
                      Special requests
                    </label>

                    <textarea
                      id="reservation-requests"
                      rows={4}
                      value={requests}
                      onChange={(event) => setRequests(event.target.value)}
                      placeholder="Allergies, special occasions or other requests..."
                      className={`${inputClass} resize-y`}
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-sm text-red-300">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-col-reverse justify-between gap-3 border-t border-[#806342]/30 pt-8 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => {
                        setError('')
                        setStep(1)
                      }}
                      className={secondaryButtonClass}
                    >
                      ← Back
                    </button>

                    <button type="submit" className={primaryButtonClass}>
                      Review reservation
                      <span className="ml-3">→</span>
                    </button>
                  </div>
                </form>
              )}

              {/* STEP 3 */}
              {step === 3 && (
                <form onSubmit={handleFinalSubmit} className="space-y-9">
                  <div>
                    <h3 className={sectionHeadingClass}>
                      Review your request
                    </h3>

                    <p className="text-sm leading-7 text-cafe-muted">
                      Please check your details before completing this
                      reservation request.
                    </p>
                  </div>

                  <div className="border border-[#806342]/40 bg-[#21170f] p-6 sm:p-8">
                    <div className="mb-6 flex items-start justify-between gap-4">
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.25em] text-cafe-gold">
                          Café Regina
                        </span>

                        <h4 className="mt-2 font-cafe text-2xl text-cafe-cream">
                          Your table
                        </h4>
                      </div>

                      <span className="border border-cafe-gold/50 px-3 py-2 text-[10px] uppercase tracking-widest text-cafe-gold">
                        Request
                      </span>
                    </div>

                    <div className="space-y-4 text-sm">
                      {[
                        ['Guests', `${guests} ${guests === 1 ? 'person' : 'people'}`],
                        ['Date', formatDate(date)],
                        ['Time', time],
                        ['Seating', preference],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className="flex justify-between gap-4 border-b border-[#806342]/20 pb-3"
                        >
                          <span className="text-cafe-muted">{label}</span>
                          <span className="text-right text-cafe-cream">
                            {value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-7 border-t border-dashed border-[#806342]/50 pt-6">
                      <p className="mb-4 text-[10px] uppercase tracking-[0.25em] text-cafe-gold">
                        Contact information
                      </p>

                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between gap-4">
                          <span className="text-cafe-muted">Name</span>
                          <span className="text-right text-cafe-cream">
                            {name}
                          </span>
                        </div>

                        <div className="flex justify-between gap-4">
                          <span className="text-cafe-muted">Email</span>
                          <span className="break-all text-right text-cafe-cream">
                            {email}
                          </span>
                        </div>

                        <div className="flex justify-between gap-4">
                          <span className="text-cafe-muted">Phone</span>
                          <span className="text-right text-cafe-cream">
                            {phone}
                          </span>
                        </div>
                      </div>
                    </div>

                    {requests.trim() && (
                      <div className="mt-6 border-t border-[#806342]/20 pt-5">
                        <p className="mb-2 text-[10px] uppercase tracking-[0.25em] text-cafe-gold">
                          Special requests
                        </p>

                        <p className="whitespace-pre-wrap text-sm leading-6 text-cafe-muted">
                          {requests}
                        </p>
                      </div>
                    )}

                    <div className="mt-7 border-t border-dashed border-[#806342]/50 pt-5 text-center">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-cafe-muted">
                        We look forward to welcoming you
                      </p>

                      <p className="mt-2 font-cafe text-xl text-cafe-gold">
                        Café Regina
                      </p>
                    </div>
                  </div>

                  {error && (
                    <p role="alert" className="text-sm text-red-300">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-col-reverse justify-between gap-3 border-t border-[#806342]/30 pt-8 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => {
                        setError('')
                        setStep(2)
                      }}
                      className={secondaryButtonClass}
                    >
                      ← Edit details
                    </button>

                    <button type="submit" className={primaryButtonClass}>
                      Complete request
                      <span className="ml-3">→</span>
                    </button>
                  </div>
                </form>
              )}
            </>
          )}
        </div>

        {/* Right-hand information panel */}
        <aside className="min-w-0 space-y-6 lg:sticky lg:top-10">
          <div className="relative h-64 overflow-hidden sm:h-80 lg:h-[420px]">
            <img
              src={interiorImage}
              alt="Interior of Café Regina"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#21170f] via-[#21170f]/10 to-transparent" />

            <div className="absolute bottom-7 left-7 right-7">
              <span className="text-[10px] uppercase tracking-[0.3em] text-cafe-gold">
                Welcome to
              </span>

              <h3 className="mt-2 font-cafe text-4xl text-cafe-cream">
                Café Regina
              </h3>

              <p className="mt-2 text-sm text-cafe-cream/80">
                A place to slow down and enjoy the moment.
              </p>
            </div>
          </div>

          {/* Reservation summary card */}
          <div className="border border-[#806342]/40 bg-[#2a1e15] p-6 sm:p-8">
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-cafe-gold">
              Your reservation
            </span>

            <h3 className="mt-3 font-cafe text-2xl text-cafe-cream">
              A table for you
            </h3>

            <div className="my-6 h-px bg-[#806342]/40" />

            <div className="space-y-5">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs uppercase tracking-wider text-cafe-muted">
                  Guests
                </span>

                <span className="text-sm text-cafe-cream">
                  {guests} {guests === 1 ? 'person' : 'people'}
                </span>
              </div>

              <div className="flex items-start justify-between gap-4">
                <span className="text-xs uppercase tracking-wider text-cafe-muted">
                  Date
                </span>

                <span className="max-w-[65%] text-right text-sm text-cafe-cream">
                  {date ? formatDate(date) : 'Not selected'}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-xs uppercase tracking-wider text-cafe-muted">
                  Time
                </span>

                <span className="text-sm text-cafe-cream">
                  {time || 'Not selected'}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-xs uppercase tracking-wider text-cafe-muted">
                  Seating
                </span>

                <span className="text-sm text-cafe-cream">
                  {preference}
                </span>
              </div>
            </div>

            <div className="my-6 h-px bg-[#806342]/40" />

            <div className="flex items-start gap-3">
              <span className="mt-0.5 text-cafe-gold">✦</span>

              <p className="text-xs leading-6 text-cafe-muted">
                Your selected date and time will appear here as you complete
                the reservation details.
              </p>
            </div>
          </div>

          {/* Location */}
          <div className="border border-[#806342]/30 bg-[#2a1e15]/60 p-6">
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-cafe-gold">
              Find us
            </span>

            <h3 className="mt-3 font-cafe text-xl text-cafe-cream">
              Visit Café Regina
            </h3>

            <address className="mt-3 text-sm not-italic leading-7 text-cafe-muted">
              Grote Markt 15
              <br />
              9060 Zelzate
              <br />
              Belgium
            </address>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Caf%C3%A9+Regina%2C+Grote+Markt+15%2C+9060+Zelzate"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-block border-b border-cafe-gold/60 pb-1 text-xs font-semibold uppercase tracking-[0.15em] text-cafe-gold transition hover:border-cafe-gold hover:text-cafe-cream"
            >
              Get directions →
            </a>
          </div>
        </aside>
      </div>
    </section>
  )
}

export default Reservation
