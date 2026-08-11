import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { applicant, device, tsumName, skillLevel, items, videoLink } = body;

    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

    if (!webhookUrl) {
      return NextResponse.json({ error: 'Webhook URLが設定されていません。' }, { status: 500 });
    }

    const discordPayload = {
      embeds: [
        {
          title: '📝 新しい記録申請が届きました',
          color: 3447003,
          fields: [
            { name: '申請者', value: applicant, inline: true },
            { name: '使用端末', value: device, inline: true },
            { name: '使用ツム', value: tsumName, inline: true },
            { name: 'スキルレベル', value: String(skillLevel), inline: true },
            { name: '使用アイテム', value: items.join(', ') || 'なし', inline: false },
            { name: '動画リンク', value: videoLink, inline: false },
          ],
          timestamp: new Date().toISOString(),
        },
      ],
    };

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(discordPayload),
    });

    if (!response.ok) {
      throw new Error('Discordへの通知に失敗しました。');
    }

    return NextResponse.json({ success: true, message: '申請が完了しました。' });
  } catch (error) {
    return NextResponse.json({ error: 'サーバーエラーが発生しました。' }, { status: 500 });
  }
}
