import type { Message, StreamEvent } from '@/types/chat'

// Sample HTML report content
export const sampleReportHTML = `<!DOCTYPE html>
<html lang="nl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Woninganalyse Rapport</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      background: #fbfbf9;
      color: #292a2d;
      line-height: 1.6;
      padding: 2rem;
    }
    .container { max-width: 800px; margin: 0 auto; }
    h1 {
      font-family: 'Playfair Display', Georgia, serif;
      font-size: 2rem;
      margin-bottom: 1rem;
      color: #292a2d;
    }
    h2 {
      font-family: 'Playfair Display', Georgia, serif;
      font-size: 1.5rem;
      margin: 2rem 0 1rem;
      color: #292a2d;
    }
    .summary-card {
      background: white;
      border-radius: 12px;
      padding: 1.5rem;
      margin-bottom: 1.5rem;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 1rem;
      margin: 1rem 0;
    }
    .stat-item {
      background: #f7f6f2;
      padding: 1rem;
      border-radius: 8px;
      text-align: center;
    }
    .stat-value {
      font-size: 1.5rem;
      font-weight: 600;
      color: #5c8b9e;
    }
    .stat-label {
      font-size: 0.875rem;
      color: #5a5a5a;
    }
    .highlight {
      background: #5c8b9e;
      color: white;
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 1rem 0;
    }
    th, td {
      padding: 0.75rem;
      text-align: left;
      border-bottom: 1px solid #eeece3;
    }
    th {
      background: #f7f6f2;
      font-weight: 600;
    }
    .badge {
      display: inline-block;
      padding: 0.25rem 0.75rem;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 500;
    }
    .badge-success { background: #d4edda; color: #155724; }
    .badge-warning { background: #fff3cd; color: #856404; }
    .badge-info { background: #d1ecf1; color: #0c5460; }
  </style>
</head>
<body>
  <div class="container">
    <h1>Woninganalyse Rapport</h1>
    <p style="color: #5a5a5a; margin-bottom: 2rem;">Amsterdam Centrum - Prinsengracht 123</p>

    <div class="summary-card">
      <h2 style="margin-top: 0;">Samenvatting</h2>
      <p>Deze woning aan de Prinsengracht biedt een uitstekende investerings­mogelijkheid in het hart van Amsterdam. De locatie scoort hoog op bereikbaarheid en voorzieningen.</p>

      <div class="stats-grid">
        <div class="stat-item">
          <div class="stat-value">€ 485.000</div>
          <div class="stat-label">Geschatte waarde</div>
        </div>
        <div class="stat-item">
          <div class="stat-value">85 m²</div>
          <div class="stat-label">Woonoppervlak</div>
        </div>
        <div class="stat-item">
          <div class="stat-value">3</div>
          <div class="stat-label">Kamers</div>
        </div>
        <div class="stat-item">
          <div class="stat-value">8.5</div>
          <div class="stat-label">Locatiescore</div>
        </div>
      </div>
    </div>

    <h2>Marktanalyse</h2>
    <div class="summary-card">
      <table>
        <thead>
          <tr>
            <th>Kenmerk</th>
            <th>Waarde</th>
            <th>Beoordeling</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Prijsontwikkeling (5 jaar)</td>
            <td>+23%</td>
            <td><span class="badge badge-success">Positief</span></td>
          </tr>
          <tr>
            <td>Gemiddelde verkooptijd</td>
            <td>18 dagen</td>
            <td><span class="badge badge-success">Snel</span></td>
          </tr>
          <tr>
            <td>Vergelijkbare woningen</td>
            <td>12 beschikbaar</td>
            <td><span class="badge badge-info">Normaal</span></td>
          </tr>
          <tr>
            <td>Huurpotentieel</td>
            <td>€ 1.850/maand</td>
            <td><span class="badge badge-success">Hoog</span></td>
          </tr>
        </tbody>
      </table>
    </div>

    <h2>Buurtinformatie</h2>
    <div class="summary-card">
      <div class="stats-grid">
        <div class="stat-item">
          <div class="stat-value">9.2</div>
          <div class="stat-label">Veiligheid</div>
        </div>
        <div class="stat-item">
          <div class="stat-value">8.8</div>
          <div class="stat-label">Voorzieningen</div>
        </div>
        <div class="stat-item">
          <div class="stat-value">9.5</div>
          <div class="stat-label">OV Bereikbaarheid</div>
        </div>
        <div class="stat-item">
          <div class="stat-value">7.9</div>
          <div class="stat-label">Parkeren</div>
        </div>
      </div>
    </div>

    <p style="margin-top: 2rem; color: #5a5a5a; font-size: 0.875rem;">
      Rapport gegenereerd door Woning Scan AI • ${new Date().toLocaleDateString('nl-NL')}
    </p>
  </div>
</body>
</html>`

// Sample text response (streamed character by character in mock)
export const sampleTextResponse = `Ik heb de technische analyse uitgevoerd voor uw bijgebouw project.

**Belangrijkste conclusies:**

Op basis van de opgegeven specificaties en locatie is het bijgebouw **vergunningvrij** onder voorwaarden van het Besluit bouwwerken leefomgeving (BBL). De constructie moet voldoen aan fundamentele belastingscombinaties conform NEN-EN 1990.

Het rapport hiernaast bevat een gedetailleerde analyse van:
- Vergunningsstatus en voorwaarden
- Constructieve eisen en funderingsvereisten
- Bouwfysische aspecten (isolatie, ventilatie, brandveiligheid)
- Relevante normen en regelgeving

Gezien uw woning uit 1971 adviseer ik een asbestinventarisatie bij aansluiting op bestaande constructies.`

// Generate mock SSE events for streaming
export function generateMockStreamEvents(_prompt: string): StreamEvent[] {
  const messageId = `msg_${Date.now()}`
  const artifactId = `art_${Date.now()}`
  const events: StreamEvent[] = []

  // Message start
  events.push({ type: 'message_start', messageId })

  // Text deltas (split into chunks)
  const textChunks = sampleTextResponse.match(/.{1,20}/g) || []
  textChunks.forEach((chunk) => {
    events.push({ type: 'text_delta', delta: chunk })
  })

  // Artifact start
  events.push({
    type: 'artifact_start',
    artifactId,
    artifactType: 'html',
    title: 'Woninganalyse Rapport',
  })

  // Artifact deltas (split into chunks)
  const htmlChunks = sampleReportHTML.match(/.{1,500}/g) || []
  htmlChunks.forEach((chunk) => {
    events.push({ type: 'artifact_delta', artifactId, delta: chunk })
  })

  // Artifact end
  events.push({ type: 'artifact_end', artifactId })

  // Message end
  events.push({ type: 'message_end', messageId, usage: { tokens: 1234 } })

  // Done
  events.push({ type: 'done' })

  return events
}

// Pre-built sample message with artifact
export const sampleAssistantMessage: Message = {
  id: 'msg_sample_1',
  role: 'assistant',
  content: sampleTextResponse,
  blocks: [
    { type: 'text', content: sampleTextResponse },
    {
      type: 'artifact',
      artifactId: 'art_sample_1',
      artifactType: 'html',
      title: 'Woninganalyse Rapport',
    },
  ],
  artifacts: [
    {
      id: 'art_sample_1',
      type: 'html',
      title: 'Woninganalyse Rapport',
      content: sampleReportHTML,
      status: 'complete',
    },
  ],
  createdAt: new Date().toISOString(),
}

// Sample user message
export const sampleUserMessage: Message = {
  id: 'msg_user_1',
  role: 'user',
  content: 'Genereer een rapport voor de woning aan Prinsengracht 123 in Amsterdam',
  createdAt: new Date().toISOString(),
}

// Welcome message for new chats
export const welcomeMessage: Message = {
  id: 'msg_welcome',
  role: 'assistant',
  content: `Welkom bij Woning Scan AI!

Ik kan je helpen met het analyseren van woningen in Nederland. Vraag me bijvoorbeeld:

- "Analyseer de woning op [adres]"
- "Wat is de waarde van een huis in [stad]?"
- "Vergelijk woningen in [buurt]"

Waar wil je mee beginnen?`,
  createdAt: new Date().toISOString(),
}
