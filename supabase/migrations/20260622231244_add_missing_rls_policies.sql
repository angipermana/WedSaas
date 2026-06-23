-- Missing RLS Policies for Invitation related tables

-- invitation_couples
CREATE POLICY "Users can CRUD own invitation_couples" ON public.invitation_couples FOR ALL USING (auth.uid() IN (SELECT user_id FROM public.invitations WHERE id = invitation_id));
CREATE POLICY "Public can view published invitation_couples" ON public.invitation_couples FOR SELECT USING (EXISTS (SELECT 1 FROM public.invitations WHERE id = invitation_id AND status = 'PUBLISHED'));

-- invitation_events
CREATE POLICY "Users can CRUD own invitation_events" ON public.invitation_events FOR ALL USING (auth.uid() IN (SELECT user_id FROM public.invitations WHERE id = invitation_id));
CREATE POLICY "Public can view published invitation_events" ON public.invitation_events FOR SELECT USING (EXISTS (SELECT 1 FROM public.invitations WHERE id = invitation_id AND status = 'PUBLISHED'));

-- gift_accounts
CREATE POLICY "Users can CRUD own gift_accounts" ON public.gift_accounts FOR ALL USING (auth.uid() IN (SELECT user_id FROM public.invitations WHERE id = invitation_id));
CREATE POLICY "Public can view published gift_accounts" ON public.gift_accounts FOR SELECT USING (EXISTS (SELECT 1 FROM public.invitations WHERE id = invitation_id AND status = 'PUBLISHED'));

-- invitation_gallery
CREATE POLICY "Users can CRUD own invitation_gallery" ON public.invitation_gallery FOR ALL USING (auth.uid() IN (SELECT user_id FROM public.invitations WHERE id = invitation_id));
CREATE POLICY "Public can view published invitation_gallery" ON public.invitation_gallery FOR SELECT USING (EXISTS (SELECT 1 FROM public.invitations WHERE id = invitation_id AND status = 'PUBLISHED'));
